# PYNEX AGENT-OS 2.0.0 - Final Release

**Release status:** Final planned versioned release of the PYNEX edition. No later feature-version release is currently planned.

## What is included

- PYNEX product identity, dashboard theme, PWA metadata, and brand assets.
- PYNEX Agent Command Center integrated with the existing authenticated server-side agent-job APIs.
- PYNEX Mission Center for browser-local planning and JSON import/export.
- Aggregate diagnostic export.
- English and Persian PYNEX documentation, deployment guidance, privacy and security notes.
- Upstream MIT license, original copyright notice, written customization permission, and third-party notice guidance.

## Important behavior and deployment notes

- Mission Center records are stored in the current browser profile. They are not server jobs and do not synchronize across devices.
- Command Center assignments are real server jobs. An agent may begin processing after an operator confirms submission, depending on server configuration and queue state.
- Agent execution continues to use the upstream application's server-side authorization and queue implementation. This edition does not replace that execution engine.
- Configure a strong administrator credential, keep exposed deployments behind HTTPS, and review `SECURITY.md` and `PRIVACY.md` before deployment.
- Validate provider credentials and agent assignment in a non-production workspace before enabling real workloads.
- The inherited launcher and internal compatibility identifiers containing `Javis` are intentionally retained where tests or existing integrations depend on them. They are not the product's public brand.

## Verification performed for this final package

- PYNEX Command Center helper test: passed.
- PYNEX diagnostic summary test: passed.
- Agent-job JavaScript regression tests: passed.
- Agent-job Python regression tests: 3 passed.
- Python byte-compilation for `server` and `system/plugins`: passed.
- Import of `server/main.py`: passed; 873 routes registered in the current environment.
- JSON manifest validation: passed.
- ZIP integrity validation: passed after packaging.
- Additional focused release tests found documentation mismatches; these were corrected before final packaging.

## Verification not completed

- The complete JavaScript test collection did not finish within the available execution window.
- The complete Python test collection was not run.
- Clean installation and end-to-end tests on Windows, macOS, Linux, and Docker were not completed here.
- A full third-party software bill of materials and platform-specific code-signing verification were not generated.

Therefore this package is a **final planned source release**, not a claim of certification on every platform or deployment topology. Operators should run the documented installation and security checks in their target environment.

## Maintenance policy

No additional numbered feature releases are planned for this edition. Security fixes or critical compatibility corrections may still be necessary if the project is operated in production; freezing the version number must not be interpreted as a promise to leave known vulnerabilities unpatched.
