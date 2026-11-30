# PYNEX AGENT-OS 2.0.0 - Final release checklist

## Included

- PYNEX product name, dashboard brand assets, PWA metadata, and bilingual project documentation.
- PYNEX Agent Command Center connected to the existing authenticated agent-job APIs.
- PYNEX Mission Center for browser-local planning and JSON import/export.
- Aggregate diagnostic export.
- Upstream MIT license, original copyright notice, written permission/provenance notice, and third-party notice guidance.
- Final release policy and deployment caveats in `FINAL-RELEASE.md`.

## Focused validation completed in this environment

- `tests/js/test_pynex_command_center.js`: passed.
- `tests/js/test_pynex_diagnostic_summary.js`: passed.
- `tests/js/test_agent_jobs_0142.js`: passed.
- `tests/js/test_agent_jobs_auto_runs.js`: passed.
- `tests/js/test_health_panel_0199.js`: passed.
- Python Agent Jobs tests: 3 passed (`test_agent_jobs_0142.py`, `test_agent_jobs_auto_runs.py`, `test_agent_jobs_workflow.py`).
- `test_windows_launcher.py`: passed.
- `test_desktop_installer.py`: passed.
- Python byte-compilation for `server` and `system/plugins`: passed.
- Import of `server/main.py`: passed; 873 routes registered in the current environment.
- JSON manifest validation: passed.
- ZIP integrity validation: passed after packaging.

## Known validation gaps

- The complete JavaScript test collection did not finish within the available execution window.
- The complete Python test collection was not run.
- Clean installation and end-to-end tests on Windows, macOS, Linux, and Docker were not completed here.
- The translation checker reports 11 machine-translated README files as stale relative to the updated English README. The Vietnamese README is hand-maintained. These translations were not falsely re-stamped as current.
- A complete third-party software bill of materials and platform-specific code-signing verification were not generated.

## Before operating a public or production instance

1. Follow `QUICKSTART.en.md` and `DEPLOY.en.md` on a clean target machine.
2. Set a strong administrator credential and use HTTPS for any non-local deployment.
3. Review `SECURITY.md`, `PRIVACY.md`, `LICENSE`, `UPSTREAM-NOTICE.md`, and `THIRD-PARTY-NOTICES.md`.
4. Configure model providers and optional integrations using credentials controlled by the operator.
5. Test agent assignment and execution in a non-production workspace before enabling real workflows.
6. Run the full test suite and platform-specific installation checks in the target environment.

## Final-release policy

This is the final planned numbered feature release of the PYNEX edition. No further feature-version release is planned. Critical security or compatibility fixes may still be necessary; a frozen feature version is not a reason to leave a known vulnerability unpatched.
