/* PYNEX Agent Command Center
 * A branded control surface over the product's authenticated agent/job APIs.
 * It does not create a second execution engine or bypass existing server permissions.
 */
(function (W, D) {
  "use strict";
  var API = "/agents", root, modal, agentList, jobList, selected = "", agents = [], counts = {}, jobs = [];
  var busy = false, refreshTimer = null, searchText = "";
  var BUCKETS = ["running", "needs_you", "waiting", "done"];
  function tw(key, vars) {
    var value = (W.t && W.t(key)) || ({ "pxcc.running": "Running", "pxcc.needs_you": "Needs your input", "pxcc.waiting": "Queued", "pxcc.done": "Completed" })[key] || key;
    if (vars) value = String(value).replace(/\{(\w+)\}/g, function (m, k) { return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m; });
    return value;
  }
  var LABELS = { running: "pxcc.running", needs_you: "pxcc.needs_you", waiting: "pxcc.waiting", done: "pxcc.done" };
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function brain() { try { return (W.currentBrainPath && W.currentBrainPath()) || "brain"; } catch (_) { return "brain"; } }
  function url(path) { return path + (path.indexOf("?") >= 0 ? "&" : "?") + "brain=" + encodeURIComponent(brain()); }
  async function request(path, options) {
    var response = await fetch(url(path), Object.assign({ credentials: "same-origin", headers: { "Accept": "application/json" } }, options || {}));
    var data; try { data = await response.json(); } catch (_) { data = {}; }
    if (!response.ok || data.ok === false) throw new Error(data.error || ("Request failed (" + response.status + ")"));
    return data;
  }
  function setNotice(message, bad) { var el = root && root.querySelector(".pxcc-notice"); if (!el) return; el.textContent = message || ""; el.hidden = !message; el.dataset.bad = bad ? "1" : "0"; }
  function currentAgent() { return agents.find(function (a) { return a.slug === selected; }) || null; }
  function renderAgents() {
    var q = searchText.toLowerCase();
    var rows = agents.filter(function (a) { return !q || (a.name + " " + a.slug + " " + (a.role || "")).toLowerCase().indexOf(q) >= 0; });
    agentList.innerHTML = rows.length ? rows.map(function (a) {
      var c = counts[a.slug] || {};
      return '<button type="button" class="pxcc-agent' + (a.slug === selected ? ' selected' : '') + '" data-agent="' + esc(a.slug) + '">' +
        '<span class="pxcc-avatar">' + esc((a.name || a.slug).trim().slice(0, 1).toUpperCase()) + '</span><span class="pxcc-agent-copy"><b>' + esc(a.name || a.slug) + '</b><small>' + esc(a.role || a.slug) + '</small></span>' +
        '<span class="pxcc-agent-counts"><i title="Running">' + Number(c.running || 0) + '</i><i title="Needs you">' + Number(c.needs_you || 0) + '</i><i title="Queued">' + Number(c.waiting || 0) + '</i></span></button>';
    }).join("") : '<div class="pxcc-empty">' + esc(tw('pxcc.no_match')) + '</div>';
  }
  function renderJobs() {
    var a = currentAgent();
    var c = a ? (counts[a.slug] || {}) : {};
    root.querySelector(".pxcc-selected-name").textContent = a ? (a.name || a.slug) : tw("pxcc.select_agent");
    root.querySelector(".pxcc-selected-role").textContent = a ? (a.role || a.slug) : tw("pxcc.select_agent_help");
    BUCKETS.forEach(function (b) { var el = root.querySelector('[data-pxcc-count="' + b + '"]'); if (el) el.textContent = Number(c[b] || 0); });
    jobList.innerHTML = jobs.length ? jobs.map(function (j) {
      var bucket = LABELS[j.bucket] ? tw(LABELS[j.bucket]) : (j.bucket || "Unknown");
      return '<article class="pxcc-job"><div class="pxcc-job-top"><b>' + esc(j.title || j.title_code || j.source_label || "Agent activity") + '</b><span class="pxcc-state" data-state="' + esc(j.bucket || "unknown") + '">' + esc(bucket) + '</span></div>' +
        '<p>' + esc(j.source_label || j.source || "Agent task") + (j.result ? ' · ' + esc(j.result) : "") + (j.reason ? ' · ' + esc(j.reason) : "") + '</p></article>';
    }).join("") : '<div class="pxcc-empty">' + esc(tw('pxcc.no_jobs')) + '</div>';
  }
  async function refresh() {
    if (busy) return; busy = true;
    try {
      var b = encodeURIComponent(brain());
      var result = await Promise.all([fetch(API + "?brain=" + b + "&prompt=0", { credentials: "same-origin" }).then(readResponse), fetch("/agents/jobs/counts?brain=" + b, { credentials: "same-origin" }).then(readResponse)]);
      agents = Array.isArray(result[0].agents) ? result[0].agents.filter(function (a) { return a && a.slug; }) : [];
      counts = result[1].counts && typeof result[1].counts === "object" ? result[1].counts : {};
      if (!agents.some(function (a) { return a.slug === selected; })) selected = agents.length ? agents[0].slug : "";
      renderAgents();
      if (selected) await loadJobs(selected); else { jobs = []; renderJobs(); }
      setNotice(tw("pxcc.connected", { count: agents.length }), false);
    } catch (e) { setNotice(e.message || "Could not load agent data.", true); }
    finally { busy = false; }
  }
  async function readResponse(r) { var d = {}; try { d = await r.json(); } catch (_) {} if (!r.ok || d.ok === false) throw new Error(d.error || ("Request failed (" + r.status + ")")); return d; }
  async function loadJobs(slug) {
    try { var d = await request("/" + encodeURIComponent(slug) + "/jobs?source=all&limit=30"); jobs = Array.isArray(d.jobs) ? d.jobs : []; renderJobs(); }
    catch (e) { jobs = []; renderJobs(); setNotice(e.message || "Could not load agent jobs.", true); }
  }
  function makeNonce() { try { return W.crypto.randomUUID().replace(/-/g, ""); } catch (_) { return Date.now().toString(36) + Math.random().toString(36).slice(2); } }
  async function assign(e) {
    e.preventDefault(); var a = currentAgent(); if (!a) { setNotice("Select an agent first.", true); return; }
    var input = root.querySelector("#pxccTask"), text = input.value.trim(); if (!text) return;
    if (!W.confirm(tw("pxcc.confirm", { name: a.name || a.slug }))) return;
    var submit = root.querySelector(".pxcc-submit"); submit.disabled = true;
    try {
      var d = await request("/" + encodeURIComponent(a.slug) + "/jobs", { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify({ text: text, target: "chat", kind: "task", nonce: makeNonce() }) });
      input.value = ""; setNotice(d.created === false ? tw("pxcc.duplicate") : tw("pxcc.accepted"), false);
      await refresh();
    } catch (err) { setNotice(err.message || "Task assignment failed.", true); }
    finally { submit.disabled = false; }
  }
  function open() { modal.hidden = false; D.body.classList.add("pxcc-open"); refresh(); if (refreshTimer) clearInterval(refreshTimer); refreshTimer = setInterval(function () { if (!modal.hidden) refresh(); }, 20000); }
  function close() { modal.hidden = true; D.body.classList.remove("pxcc-open"); if (refreshTimer) clearInterval(refreshTimer); refreshTimer = null; }
  function init() {
    var studio = D.getElementById("studioOpenBtn"); if (!studio || D.getElementById("pynexCommandCenterOpen")) return;
    var trigger = D.createElement("button"); trigger.id = "pynexCommandCenterOpen"; trigger.type = "button"; trigger.className = "studio-open-btn pxcc-trigger"; trigger.textContent = tw("pxcc.button"); trigger.title = tw("pxcc.dialog_title"); studio.parentNode.insertBefore(trigger, studio.nextSibling);
    var css = D.createElement("link"); css.rel = "stylesheet"; css.href = "/static/pynex-command-center.css?v=2"; D.head.appendChild(css);
    root = D.createElement("div"); root.innerHTML = '<div class="pxcc-backdrop" hidden><section class="pxcc-modal" role="dialog" aria-modal="true" aria-labelledby="pxccHeading">' +
      '<header class="pxcc-head"><div><div class="pxcc-kicker">PYNEX COMPANY · AGENT OPERATIONS</div><h2 id="pxccHeading">' + esc(tw('pxcc.title')) + '</h2><p>' + esc(tw('pxcc.subtitle')) + '</p></div><button type="button" class="pxcc-close" aria-label="' + esc(tw('pxcc.close')) + '">×</button></header>' +
      '<div class="pxcc-notice" role="status" hidden></div><div class="pxcc-layout"><aside class="pxcc-sidebar"><div class="pxcc-sidebar-head"><b>' + esc(tw('pxcc.agents')) + '</b><button type="button" class="pxcc-refresh" title="' + esc(tw('pxcc.refresh')) + '">↻</button></div><input class="pxcc-search" type="search" placeholder="' + esc(tw('pxcc.search')) + '" aria-label="' + esc(tw('pxcc.search')) + '"><div class="pxcc-agents"></div></aside>' +
      '<main class="pxcc-main"><div class="pxcc-profile"><div><h3 class="pxcc-selected-name">Select an agent</h3><p class="pxcc-selected-role">Choose an agent to inspect its work</p></div><div class="pxcc-stats">' + BUCKETS.map(function (b) { return '<div><b data-pxcc-count="' + b + '">0</b><small>' + LABELS[b] + '</small></div>'; }).join("") + '</div></div>' +
      '<form class="pxcc-assign"><label for="pxccTask">' + esc(tw('pxcc.assign')) + '</label><textarea id="pxccTask" maxlength="6000" rows="3" placeholder="' + esc(tw('pxcc.task_placeholder')) + '" required></textarea><div><small>' + esc(tw('pxcc.task_hint')) + '</small><button class="pxcc-submit" type="submit">' + esc(tw('pxcc.submit')) + '</button></div></form>' +
      '<div class="pxcc-work-head"><b>' + esc(tw('pxcc.recent')) + '</b><span>' + esc(tw('pxcc.latest')) + '</span></div><div class="pxcc-jobs"></div></main></div><footer class="pxcc-foot">' + esc(tw('pxcc.foot')) + '</footer></section></div>';
    D.body.appendChild(root); modal = root.querySelector(".pxcc-backdrop"); agentList = root.querySelector(".pxcc-agents"); jobList = root.querySelector(".pxcc-jobs");
    trigger.addEventListener("click", open); root.querySelector(".pxcc-close").addEventListener("click", close); modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    D.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });
    root.querySelector(".pxcc-refresh").addEventListener("click", refresh); root.querySelector(".pxcc-search").addEventListener("input", function (e) { searchText = e.target.value || ""; renderAgents(); });
    agentList.addEventListener("click", function (e) { var b = e.target.closest("[data-agent]"); if (!b) return; selected = b.dataset.agent; renderAgents(); loadJobs(selected); });
    root.querySelector(".pxcc-assign").addEventListener("submit", assign);
  }
  W.PynexCommandCenter = { escapeHTML: esc, labels: { running: tw("pxcc.running"), needs_you: tw("pxcc.needs_you"), waiting: tw("pxcc.waiting"), done: tw("pxcc.done") }, statusKeys: LABELS, normalizeAgents: function (v) { return Array.isArray(v) ? v.filter(function (a) { return a && typeof a.slug === "string" && a.slug; }) : []; } };
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", init); else init();
})(window, document);
