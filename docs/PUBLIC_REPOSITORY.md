# Public repository boundary — THEATER-NEW-GIT-001

The public repository contains the existing frontend source, assets/fonts/license,
locked dependencies/configuration, mock services/data, tests and current prototype
scope, stack, module inventory, acceptance, limitations, demonstration and delivery docs.
No application behavior or dependency was changed for this initial publication.

Local-only exclusions are deliberate: private governance/planning records and their
Library/account references, archived audit reports, generated screenshots/PDFs/CSVs/logs,
ZIP delivery artifacts, dependencies, build output/caches and private tooling directories.
They remain on the owner's disk and are not deleted. Public-facing scope is documented
in PROTOTYPE_SCOPE.md; it is not a newly approved replacement for historical requirements.

Some acceptance/delivery documents retain relative references to the complete local
handoff's evidence and historical records. Those targets are intentionally absent from
the public repository. Test source is included so checks can be rerun locally; browser
QA requires separately provisioned Playwright/Chromium and axe where applicable.
The previously prepared delivery ZIP is a separate local deliverable, not a Git asset.

All customer/identity/payment/bank operations are fictional. Demo passwords/personas are
public simulation controls, not actual credentials. Never put real NIC documents, slips,
banking information, credentials or customer records in this repository. The prototype
is not production software; see KNOWN_LIMITATIONS.md and ACCEPTANCE_REPORT.md.

Initial publication validation (16 December 2026): production build and TypeScript
passed; 37/37 Vitest tests passed in two files. ESLint is not configured. Existing
Zod annotation and large-bundle warnings remain. Candidate-file scans found no supported
credential patterns or private Library/account links; this is not a security certification.
