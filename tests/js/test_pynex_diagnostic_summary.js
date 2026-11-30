"use strict";
const assert = require("assert");
const health = require("../../dashboard/health-panel.js");
const summary = health.diagnosticSummary([
  { id: "private-id", status: "open", source: "workflow", message: "do not export this", error: "secret" },
  { status: "needs_you", source: "workflow", title: "private title" },
  { status: "open", source: "webhook" }
], { window_h: 12, issues: [{ error: "private stack trace" }] },
{ errors: [{ msg: "private browser error", ua: "private user agent" }] }, new Date("2026-11-30T12:00:00.000Z"));
assert.strictEqual(summary.product, "PYNEX AGENT-OS");
assert.strictEqual(summary.incidents.total, 3);
assert.deepStrictEqual(summary.incidents.by_status, { open: 2, needs_you: 1 });
assert.deepStrictEqual(summary.incidents.by_source, { workflow: 2, webhook: 1 });
assert.strictEqual(summary.health_scan.window_hours, 12);
assert.strictEqual(summary.health_scan.issue_groups, 1);
assert.strictEqual(summary.client_errors.groups, 1);
const serialized = JSON.stringify(summary);
["private-id", "do not export this", "secret", "private title", "private stack trace", "private browser error", "private user agent"].forEach(value => {
  assert(!serialized.includes(value), "diagnostic export leaked: " + value);
});
console.log("PYNEX diagnostic summary tests passed");
