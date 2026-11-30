# PYNEX AGENT-OS — Edition Notes

## Edition identity

- Product name: **PYNEX AGENT-OS**
- Edition label: **PYNEX Edition**
- Publisher / maintainer: **PYNEX Company**
- GitHub organization: `pynexCompany`
- Release line: `2.0.0-pynex`
- Release status: **Final public release** (no further versioned feature releases are planned).

## Changes in the PYNEX edition

1. Introduced PYNEX product naming in the dashboard document title, application metadata, and installable-app metadata.
2. Added a dedicated PYNEX visual identity layer with a blue/cyan accent palette, updated brand lockup, and PYNEX edition marker.
3. Replaced the default dashboard logo and installable PWA icons with a PYNEX monogram artwork.
4. Added PYNEX-specific English and Persian project documentation.
5. Added this edition note and an upstream provenance notice while retaining the upstream MIT license text.

## Compatibility approach

Internal JavaScript globals, storage keys, API routes, and historical identifiers containing `Javis` have not been globally renamed. They may be referenced by plugins, saved settings, migrations, tests, and external integrations. A future migration must identify each dependency and provide compatibility aliases before changing these identifiers.

## PYNEX Agent Command Center (2.0.0)

Added a PYNEX-branded operational dashboard that lists agents in the currently selected workspace, reads their workload counters and recent jobs from the existing server endpoints, and submits tasks through the existing authenticated `POST /agents/{slug}/jobs` route. The feature does not introduce a parallel execution engine or bypass server authorization. It asks for operator confirmation before task submission and refreshes workload data while open.

## Validation status

The PYNEX edition adds original branding, documentation, diagnostic export, local mission planning, and the Agent Command Center integration. The underlying application remains based on the upstream Javis OS codebase. This release has not been tested on every target operating system or deployment topology; complete the documented test suite and clean installation checks before treating a deployment as production-certified.

## PYNEX Mission Center (1.2.0)

The dashboard now includes a local-first Mission Center for organizing agent work. Operators can create mission records, assign an agent label, add a description, set priority, move records through Planned / In progress / Blocked / Completed, filter the queue, and import or export JSON.

Mission Center data is stored in the browser's local storage on the current device/profile. This feature is a planning and tracking workspace only: it does not dispatch, execute, or monitor agent runs, and its records are not synchronized to the server. JSON exports contain mission content entered by the operator; review the file before sharing it.

Validation for this release: JavaScript syntax and dashboard asset integration checks passed. A full application regression suite and clean installation test have not yet been completed.
