> Current enhancement acceptance/delivery: [EH03 final report](enhancements/EH03_FINAL_REPORT.md).
> The CN-07 report below is preserved historical evidence; its READY label and old ZIP
> do not establish complete acceptance of the expanded enhancement scope.

# Theater New — final Codex prototype delivery (CN-07)

16 December 2026 (Asia/Colombo). **READY for the approved guided frontend-only client
demonstration.** The CN-06 critical History editor defect is corrected and retested.
This is a fictional prototype, not production software or completion of deferred scope.
The historical Day 03 delivery report is preserved in
[archive/FINAL_DELIVERY_REPORT_DAY03.md](archive/FINAL_DELIVERY_REPORT_DAY03.md).

## Project status and scope

One existing React/TypeScript/Vite SPA delivers public discovery, customer self-service
and **39 administrative module representations**, with canonical browser-local mock
business records, shared design system and responsive light/dark/system themes.
No application recreation, new major feature, backend, dependency change, real service,
commit/push/merge or deployment. [Scope](PROTOTYPE_SCOPE.md),
[individual module inventory](MODULE_INVENTORY.md), [current acceptance](ACCEPTANCE_REPORT.md).

## Final technology stack

React 19.3.1, TypeScript 5.9.3, Vite 7.3.8, Tailwind 4.3.5, local shadcn-style
Radix/CVA primitives, Router 7.18.7, Lucide 0.468.0, Motion 12.43.0, Zustand 5.1.0,
TanStack Query 5.108.7/Table 8.21.3, MSW 2.15.0, RHF 7.93.0/Zod 4.6.7,
Recharts 3.11.3, DayPicker 9.14.0/date-fns 4.4.0, browser storage and Vitest 3.2.7.
No application dependencies introduced. [Complete versions/architecture](TECH_STACK.md).

## Booking/customer/business coverage

Room/date/time/duration/guest/add-on → priced quote → absolute 30-minute hold →
synthetic NIC → fictional instructions/sample proof → shared admin review → reasoned
rejection/correction/resubmission or approval → confirmed booking, immutable downloadable
sample invoice, linked transaction, notification, points and finance/dashboard updates.
Expiry/conflict, role switching, limited reviewer guards and reset are verified.

Public/portal screens and all 39 original admin routes remain available. A13 Customer
History now correctly exposes read-only derived details/search/sort/CSV rather than an
unsupported save. Secondary marketing/loyalty/referral/content/media/user/role/settings
modules have representative actions and disclosed limits; no claim of full enterprise
functionality. Income/expense/reporting views are illustrative, not real accounting.

## Corrections and validation

- CN-06 DEF-01 fixed through A13 mock read-only metadata/API guard; no duplicate history.
- CN-06 DEF-03 fixed through correctly ordered empty booking/payment headings.
- **Build and type-check PASS; 37/37 Vitest tests PASS (two files).**
- **16/16 compiled browser scenario groups PASS**, including all 39 populated admin routes.
- **7/7 focused groups, 8/8 axe scans PASS** across corrected states, 1440/360px, both themes.
- No ESLint or dedicated component suite configured; no passing result invented.
- CN-06's full responsive/keyboard matrix remains historical supporting evidence.
- Existing nonfatal MSW update warning reproduced once in the full journey; focused run
  recorded no page errors. Zod/main-chunk build warnings remain. Not a clean-console,
  formal accessibility, cross-browser or security certification.

[Acceptance and raw logs](ACCEPTANCE_REPORT.md), [limitations](KNOWN_LIMITATIONS.md).
Screenshots: [read-only history](evidence/cn07/focused/history-readonly-1440.png),
[mobile history](evidence/cn07/focused/history-readonly-360.png),
[dark mobile empty state](evidence/cn07/focused/empty-bookings-dark-360.png).
CN-06 desktop/tablet/mobile screenshots are retained as broader visual evidence.

## Client demonstration

Follow [CLIENT_DEMO_GUIDE.md](CLIENT_DEMO_GUIDE.md), a **28-minute sequence** covering
introduction, public rooms, account/booking/NIC/payment/review/invoice/dashboard,
promotions/loyalty/referrals/income/expenses, themes/mobile and reset.

Extract → Node 22.12+ → `npm ci` → `npm run dev -- --port 5173 --strictPort` →
http://127.0.0.1:5173. For presentation, build then
`npm run preview -- --port 4179 --strictPort` → http://127.0.0.1:4179.
Use one origin. Asha: asha@example.test / demo1234; administrator: /admin/login →
Enter as super administrator. Super-admin Demo tools → Reset fictional data → confirm.
Never use real identity/payment information. The displayed password is a public demo
control, not an actual credential. No external publishing is authorized.

## Exported package

**THEATER-NEW_Final_Codex_Prototype.zip** is a source delivery with one top-level folder.
It contains application source, exact package manifest/lock, configuration, public
assets/fonts/worker, canonical mock data, tests, documentation and screenshot/evidence
records. Excludes node_modules, Git/editor/private directories, temporary harness copies,
build output/caches, secrets, real credentials and sensitive documents. The production
bundle was built/validated locally; it is not included because a compiled-build export
was not separately requested. Recreate it with `npm run build`.

[Package manifest, checksums and verification](DELIVERY_PACKAGE.md).
No external upload/publication. Source/lock hashes, CRC and file inventory verify the
archive; an external SHA-256 sidecar accompanies it. Historical evidence remains clearly
identified; incomplete/failed test attempts are not presented as successes.

## Future production recommendations

1. Validate actual venue, hours/pricing, identity/privacy, payment/review deadlines,
   cancellation/refund/no-show, accounting/tax, loyalty/referral and role policies.
2. Separately design secure authentication/authorization, transactional database/locking,
   storage, integrations, audit, secrets, privacy/retention and operational recovery.
3. Replace representative catalogues with validated workflows; define API/data contracts
   and migrations, actual accounting/reporting and integration responsibilities.
4. Add approved lint/component tooling, cross-browser/assistive-technology/manual WCAG
   evaluation, real-device/performance/security/concurrency and production acceptance.
5. Resolve the worker lifecycle/build packaging warnings; establish release/deployment,
   observability/backup/incident runbooks and obtain explicit deployment authorization.

Do not connect real systems or elevate demo defaults to client-approved production rules.
The open decision register remains unchanged. Repository is on master without a HEAD
commit; existing project files remain untracked. No user changes overwritten, staging,
commit, push or deployment performed.


## Current integration delivery

THEATER-NEW-FULL-INTEGRATION-001: source delivery on fix/theater-new-full-integration;
main and feat/theater-new-enhancements preserved. Current recovery, reconciliation,
coverage, tests, limitations and evidence: enhancements/FULL_INTEGRATION_REPORT.md.
Earlier package/ZIP results remain historical. No new deployment or ZIP is produced.


## BF-001 source continuation

Current source branch fix/nic-verification-and-loyalty-rewards; separate requested NIC
and loyalty correction commits. Identity now precedes holds and loyalty/rewards have one
ledger with distinct responsibilities. Current results: bugfixes/BF001_FINAL_REPORT.md.
No deployment, ZIP, main merge or dependency change in this task.
