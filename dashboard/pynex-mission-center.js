/* PYNEX Mission Center — local-first mission planning for human-supervised agents.
 * This module organizes missions only; it does not execute agents or call backend APIs.
 */
(function () {
  "use strict";
  var KEY = "pynex.agentos.missions.v1";
  var STATES = ["planned", "active", "blocked", "completed"];
  var LABELS = { planned: "Planned", active: "In progress", blocked: "Blocked", completed: "Completed" };
  var root, modal, list, filter = "all", missions = [];
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function read() {
    try { var x = JSON.parse(localStorage.getItem(KEY) || "[]"); missions = Array.isArray(x) ? x.filter(function (m) { return m && typeof m.title === "string"; }) : []; }
    catch (_) { missions = []; }
  }
  function write() { try { localStorage.setItem(KEY, JSON.stringify(missions)); } catch (_) { notice("Could not save locally. Check browser storage permissions.", true); } }
  function notice(msg, bad) { var n = root && root.querySelector(".pxm-notice"); if (n) { n.textContent = msg; n.dataset.bad = bad ? "1" : "0"; n.hidden = false; } }
  function count(s) { return missions.filter(function (m) { return m.status === s; }).length; }
  function render() {
    if (!list) return;
    var rows = missions.filter(function (m) { return filter === "all" || m.status === filter; });
    root.querySelector("[data-count='all']").textContent = missions.length;
    STATES.forEach(function (s) { var el = root.querySelector("[data-count='" + s + "']"); if (el) el.textContent = count(s); });
    list.innerHTML = rows.length ? rows.map(function (m) {
      var next = STATES[(STATES.indexOf(m.status) + 1) % STATES.length];
      return '<article class="pxm-card" data-id="' + esc(m.id) + '"><div class="pxm-card-main"><div class="pxm-card-title">' + esc(m.title) + '</div>' +
        '<div class="pxm-card-meta">' + esc(m.agent || "Unassigned") + ' <span>·</span> ' + esc(m.priority || "Normal") + ' priority <span>·</span> ' + esc(LABELS[m.status] || "Planned") + '</div>' +
        (m.description ? '<p>' + esc(m.description) + '</p>' : '') +
        '</div><div class="pxm-card-actions"><button type="button" data-action="cycle" title="Move to ' + esc(LABELS[next]) + '">Move →</button><button type="button" data-action="delete" class="danger" title="Delete mission">Delete</button></div></article>';
    }).join("") : '<div class="pxm-empty">No missions here yet. Create a mission to start organizing your agent work.</div>';
  }
  function open() { read(); render(); modal.hidden = false; document.body.classList.add("pxm-open"); var f = root.querySelector("#pxmTitle"); if (f) f.focus(); }
  function close() { modal.hidden = true; document.body.classList.remove("pxm-open"); }
  function download() {
    var payload = { product: "PYNEX AGENT-OS", feature: "Mission Center", schema_version: 1, exported_at: new Date().toISOString(), execution_notice: "Planning data only. Missions are not executed by this export.", missions: missions };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }); var url = URL.createObjectURL(blob);
    var a = document.createElement("a"); a.href = url; a.download = "pynex-agent-missions.json"; a.click(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function importFile(file) {
    if (!file) return; var reader = new FileReader();
    reader.onload = function () { try { var data = JSON.parse(String(reader.result || "")); var incoming = Array.isArray(data) ? data : data.missions;
      if (!Array.isArray(incoming)) throw new Error("Invalid format");
      var valid = incoming.filter(function (m) { return m && typeof m.title === "string" && m.title.trim(); }).map(function (m) {
        return { id: "pxm-" + Math.random().toString(36).slice(2, 10), title: m.title.slice(0, 140), description: String(m.description || "").slice(0, 1200), agent: String(m.agent || "").slice(0, 80), priority: ["Low", "Normal", "High", "Urgent"].indexOf(m.priority) >= 0 ? m.priority : "Normal", status: STATES.indexOf(m.status) >= 0 ? m.status : "planned", created_at: new Date().toISOString() };
      });
      missions = missions.concat(valid); write(); render(); notice(valid.length + " mission(s) imported.");
    } catch (_) { notice("Import failed: the selected file is not a valid PYNEX mission export.", true); } };
    reader.readAsText(file);
  }
  function init() {
    var studio = document.getElementById("studioOpenBtn"); if (!studio || document.getElementById("pynexMissionOpen")) return;
    var trigger = document.createElement("button"); trigger.id = "pynexMissionOpen"; trigger.className = "studio-open-btn pxm-trigger"; trigger.type = "button"; trigger.textContent = "✦ Mission Center"; trigger.title = "PYNEX Mission Center";
    studio.parentNode.insertBefore(trigger, studio.nextSibling);
    var style = document.createElement("link"); style.rel = "stylesheet"; style.href = "/static/pynex-mission-center.css?v=1"; document.head.appendChild(style);
    root = document.createElement("div"); root.innerHTML = '<div class="pxm-backdrop" hidden><section class="pxm-modal" role="dialog" aria-modal="true" aria-labelledby="pxmHeading">' +
      '<header class="pxm-head"><div><div class="pxm-eyebrow">PYNEX COMPANY · AGENT OPERATIONS</div><h2 id="pxmHeading">Mission Center</h2><p>Plan and track work assigned to your AI agents.</p></div><button type="button" class="pxm-close" aria-label="Close">×</button></header>' +
      '<div class="pxm-stats"><button data-filter="all" class="selected">All <b data-count="all">0</b></button>' + STATES.map(function (s) { return '<button data-filter="' + s + '">' + LABELS[s] + ' <b data-count="' + s + '">0</b></button>'; }).join("") + '</div>' +
      '<form class="pxm-form"><label>Mission title<input id="pxmTitle" maxlength="140" required placeholder="e.g. Review API security findings"></label>' +
      '<label>Assigned agent<input id="pxmAgent" maxlength="80" placeholder="Agent name (optional)"></label>' +
      '<label class="wide">Description<textarea id="pxmDescription" maxlength="1200" rows="2" placeholder="Goal, context, and expected outcome"></textarea></label>' +
      '<label>Priority<select id="pxmPriority"><option>Normal</option><option>Low</option><option>High</option><option>Urgent</option></select></label>' +
      '<button class="pxm-add" type="submit">＋ Add mission</button></form>' +
      '<div class="pxm-list-head"><h3>Mission queue</h3><div><button type="button" class="pxm-secondary" data-action="export">Export JSON</button><button type="button" class="pxm-secondary" data-action="import">Import JSON</button><input type="file" accept="application/json,.json" hidden></div></div>' +
      '<div class="pxm-notice" role="status" hidden></div><div class="pxm-list"></div>' +
      '<footer class="pxm-foot">Saved in this browser only · Planning workspace, not an execution engine.</footer></section></div>';
    document.body.appendChild(root); modal = root.querySelector(".pxm-backdrop"); list = root.querySelector(".pxm-list");
    trigger.addEventListener("click", open); root.querySelector(".pxm-close").addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });
    root.querySelector(".pxm-form").addEventListener("submit", function (e) { e.preventDefault(); var title = root.querySelector("#pxmTitle").value.trim(); if (!title) return;
      missions.unshift({ id: "pxm-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: title, agent: root.querySelector("#pxmAgent").value.trim(), description: root.querySelector("#pxmDescription").value.trim(), priority: root.querySelector("#pxmPriority").value, status: "planned", created_at: new Date().toISOString() });
      write(); e.target.reset(); render(); notice("Mission added to your local queue."); root.querySelector("#pxmTitle").focus(); });
    root.querySelector(".pxm-stats").addEventListener("click", function (e) { var b = e.target.closest("[data-filter]"); if (!b) return; filter = b.dataset.filter; root.querySelectorAll("[data-filter]").forEach(function (x) { x.classList.toggle("selected", x === b); }); render(); });
    list.addEventListener("click", function (e) { var b = e.target.closest("[data-action]"); if (!b) return; var card = b.closest("[data-id]"), idx = missions.findIndex(function (m) { return m.id === card.dataset.id; }); if (idx < 0) return;
      if (b.dataset.action === "delete") { if (!window.confirm("Delete this mission?")) return; missions.splice(idx, 1); }
      else { var s = STATES.indexOf(missions[idx].status); missions[idx].status = STATES[(s + 1) % STATES.length]; }
      write(); render(); });
    root.addEventListener("click", function (e) { var b = e.target.closest("[data-action]"); if (!b) return; if (b.dataset.action === "export") download(); if (b.dataset.action === "import") root.querySelector("input[type=file]").click(); });
    root.querySelector("input[type=file]").addEventListener("change", function (e) { importFile(e.target.files && e.target.files[0]); e.target.value = ""; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
