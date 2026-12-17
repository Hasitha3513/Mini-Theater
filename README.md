# Theater New — final frontend prototype

A fictional private-cinema booking and business-management demonstration: public website,
customer portal and 39 administrative module representations in one React/TypeScript SPA.
**No real payments, identity documents, credentials, bank details or customer data.**

## Start locally

Use Node **22.12+** (CN-07 tested with 24.22.0), npm and a recent browser with Service
Workers enabled. From the extracted package root:

```bash
npm ci
npm run dev -- --port 5173 --strictPort
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). Keep customer/admin actions on the
same origin and preferably in one writer tab. Do not open index.html as a local file.
Network access is needed for initial npm installation; app assets/mocks are local.

```bash
npm run typecheck
npm test
npm run build
npm run preview -- --port 4179 --strictPort
```

Compiled preview: [http://127.0.0.1:4179](http://127.0.0.1:4179). It has separate demo
storage from port 5173. Hosting must support SPA route fallback and a secure origin or
localhost for the mock Service Worker. No external publishing is authorized.

## Demonstrate

Customer `/login`: **asha@example.test / demo1234**, or simulated Google sign-in.
Administrator `/admin/login`: **Enter as super administrator**; no actual admin password.
Reviewer has four allowed module areas. Register only unused fictional `@example.test`
addresses. The displayed password is a public simulation control, never a real secret.

Super administrator → Demo tools → Reset fictional data → confirm. The prepared fixtures
include held, pending, rejected, expired and confirmed bookings. Reset erases demo changes.
Use [the 28-minute guide](docs/CLIENT_DEMO_GUIDE.md), starting from freshly reset data.

## Full integration and migration recovery

Historical integration branch: `fix/theater-new-full-integration`. See the
[full integration report](docs/enhancements/FULL_INTEGRATION_REPORT.md) for the actual
browser-data recovery, original/enhancement reconciliation,107 fresh tests, all20 migrated
integration scenarios and current browser evidence. Main and enhancement history remain
preserved. No dependency or framework change.

The previously failing early EH02 repository now migrates additively to business revision2.
A verified original storage snapshot precedes migration save. Never clear site data or
reset to resolve migration errors: use **Export original saved data** in the error panel
or Demo tools, keep that private file, and investigate the reported path. No automatic
reset occurs. Existing deadlines, invoices, point history and configured false values stay
unchanged. Whole-data recovery export differs from the settings-only configuration export.

Readiness remains **CONDITIONALLY READY**: missing original enhancement master fields,
representative modules and documented production limitations are not claimed complete.
Older reports below describe their historical package results.

## EH03 final enhancement delivery

Current readiness and all20 mandatory integration results:
[final enhancement report](docs/enhancements/EH03_FINAL_REPORT.md).
[Current module inventory](docs/MODULE_INVENTORY.md),
[screens/navigation/data/API inventory](docs/enhancements/EH03_ARCHITECTURE_INVENTORY.md)
and [updated28-minute demo guide](docs/CLIENT_DEMO_GUIDE.md).

Historical EH03 branch: `feat/theater-new-enhancements`. EH03 groups the operations navigation,
connects shared offer eligibility to actual time slots, plays the existing original
synthetic room video, protects both reservations' turnaround buffers and improves
SVG label contrast/error headings/native accessible gallery labels. No dependency change.
The authoritative enhancement master individual fields remain unavailable; exact
completeness is not claimed. See the final report for fresh CLI/browser evidence,
conditional readiness and GitHub delivery verification. Old CN/EH01/EH02 reports and ZIP
are historical; source delivery is not deployment or production approval.

## Historical EH02 / WP02 business enhancement update

Refund management, advertisement publication, loyalty benefits, direct-referral hierarchy,
structured CMS, multimedia hero and the16-category configuration centre are now connected
to the same fictional booking repository. Start at `/admin/operations/configuration` or
use **Operations workspace**; customers use `/account/refunds`, `/account/loyalty` and
`/account/referrals`. Required paid-invoice/refund/identity/permission guards remain active.

[WP02 handoff](docs/enhancements/EH_WP02_HANDOFF.md),
[all23 enhancement coverage](docs/enhancements/EH_TRACEABILITY.md),
[settings field register](docs/enhancements/EH02_SETTINGS_REGISTER.md) and
[provisional owner decisions](docs/enhancements/EH02_DECISIONS.md) record the exact scope.
Original enhancement master Section23 fields are still unavailable; the owner authorized
a labelled fallback. Do not claim exact master-field or production completeness.

Historical EH02 CLI: **77 unit/request tests**, typecheck and build pass. Final browser results
and local screenshot paths are in the WP02 handoff. No dependency/lockfile changes.
The original small synthetic silent WebM is local; no actual payments/refunds, external
identity/banking/auth/email/SMS/analytics or cloud storage. ESLint/component suites remain
unconfigured. Configuration export/import covers settings plus booking/NIC configuration,
not a complete data backup. Existing delivery ZIP/CN acceptance reports remain historical.

Browser QA: `node tests/eh02_browser_e2e.cjs` with externally provisioned Playwright/
Chromium/axe, alongside the existing original and EH01 scripts. Normal local start/build
commands above are unchanged. No push/deployment or new delivery ZIP in WP02.

## Historical rapid EH01 / WP01 enhancement update

The new shared operations workspace is at `/admin/operations/rooms` (super administrator;
use **Operations workspace** in the sidebar footer). It includes room/media publication,
native SVG layouts, inventory, customer 360, booking operations, hours/closures, commercial
rules, services, conditions and reservation/identity configuration. Customer profile,
room galleries/layouts, calendar and checkout use those same fictional records.

[WP01 handoff](docs/enhancements/EH_WP01_HANDOFF.md) records current results and limits;
[traceability](docs/enhancements/EH_TRACEABILITY.md) distinguishes all23 enhancement groups.
Build/typecheck and **55 unit/request tests**, **16 original browser groups** and
**13 enhancement browser groups** pass. Targeted checks cover 56 responsive measurements
and6 sampled axe scans; no full accessibility certification. Run the new browser suite
with `node tests/eh01_browser_e2e.cjs` and externally provisioned Playwright/Chromium/axe.

Version1 data migrates additively to schema2 with a local recovery copy; reset removes
that copy and restores compatible fixtures. Same-origin/one-writer demo limits remain.
No new dependencies. Video is a synthetic storyboard. Refunds, advanced ads/loyalty/
referrals/CMS/hero and full A–P settings remain WP02. Historical CN-07 delivery/acceptance
below predates this enhancement and its ZIP has not been rebuilt or republished.

## Historical delivery and acceptance

- [Final delivery](docs/FINAL_DELIVERY_REPORT.md): package contents and final results.
- [Current acceptance](docs/ACCEPTANCE_REPORT.md): CN-06 findings and CN-07 corrections.
- [Scope](docs/PROTOTYPE_SCOPE.md), [39-module inventory](docs/MODULE_INVENTORY.md),
  [technical stack](docs/TECH_STACK.md), [known limitations](docs/KNOWN_LIMITATIONS.md).
- [Design system](docs/DESIGN_SYSTEM.md), [unresolved production decisions](docs/UNRESOLVED_CLIENT_DECISIONS.md).
- Historical reports/evidence (including failed initial tests) remain under `docs/`.
  The old Day 03 final report is preserved in `docs/archive/FINAL_DELIVERY_REPORT_DAY03.md`.

CN-07 fixes the invalid Customer History edit action and two empty-state heading defects.
No major features or dependencies were added. Build/type-check and 37 unit/request tests
pass; compiled end-to-end and focused UI results are in the current acceptance report.
No ESLint or dedicated component-test suite is configured. Formal WCAG/cross-browser,
security and production readiness are not claimed. A nonfatal intermittent MSW worker
update warning and build-size/annotation warnings remain disclosed.

## Structure and QA

`src/app`: routing/layouts/session/theme; `src/features`: screens; `src/components`:
shared UI; `src/domain`: canonical model/seed/rules; `src/mocks`: MSW/browser persistence;
`src/lib`: typed client/query/PDF; `public`: original fictional room concepts, local fonts
and worker; `tests`: Vitest and optional externally provisioned browser QA.

Browser tests require separate Playwright/Chromium; axe checks also require axe-core.
Set `PLAYWRIGHT_MODULE_PATH`, `CHROMIUM_PATH`, `BASE_URL` and optionally `AXE_PATH`.
Run `node tests/cn03_browser_e2e.cjs` (set `EVIDENCE_DIR` for output) and
`node tests/cn07_delivery_smoke.cjs`. Python historical scripts require Python Playwright
and use their documented test ports. Browser QA tools are not runtime dependencies.

The ZIP includes source, locked dependencies, configuration, public assets/mock data,
tests, docs and evidence. It omits node_modules, build output/caches, private directories
and temporary QA harness copies; run the build locally. See the package manifest for hashes.

## Public repository

See [publication boundary](docs/PUBLIC_REPOSITORY.md) for intentionally local-only
governance, historical evidence and delivery artifacts. These are preserved locally;
some handoff-document references therefore do not resolve in the public checkout.

## BF-001 — identity before booking and unified loyalty

Current branch: `fix/nic-verification-and-loyalty-rewards`. Customer identity validation
now precedes any protected booking/hold; browsing remains public. Sign in, open
**Identity Verification Centre**, confirm fictional-only data, explicitly select the
matching sample profile and synthetic front/back documents, then run simulated OCR.
Valid system approval permits booking while separate administrator review is pending.
Admin `/admin/nic-verifications` owns structured rules and independent decisions.

`/account/loyalty` is **My Loyalty & Rewards**; `/admin/loyalty` and `/admin/rewards`
separate programme, membership benefits and redeemable catalogue using one points ledger.
Legacy booking flags are not upgraded into account approval. Existing paid records and
loyalty history remain; no reset is needed. See [BF-001 report](docs/bugfixes/BF001_FINAL_REPORT.md).


Opt-in backend authentication pilot: see [setup and validation](docs/AUTH_FRONTEND_INTEGRATION.md). Demo mode remains the default.

Current live business integration scope and limitations: [integration report](docs/BACKEND_INTEGRATION_REPORT.md) and [39-module inventory](docs/BACKEND_MODULE_INVENTORY.md). Demo remains the default; cloud acceptance is not complete.
