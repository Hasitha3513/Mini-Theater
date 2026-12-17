# Theater New — rapid prototype
- Read the approved THEATER-NEW_Rapid_Three-Day_Prototype_Baseline.md, original
  master requirements, P00/P01 records, ED-01–ED-10, and provisional/pending/
  deferred registers before coding. Historical P00/P01 stay closed; reconcile
  approved records with proposed P01-BD/PD and open CV/DF indexes; no invented
  entries or approvals. Latest explicit approval wins. Preserve prior records.
- Work in one React/TS/Vite SPA, public/customer/admin route areas. React Router,
  Tailwind + shadcn/ui, Lucide, Motion, Zustand, TanStack Query, MSW, RHF/Zod,
  TanStack Table, Recharts, DayPicker/date-fns; FullCalendar Standard only if
  needed. Reuse approved lockfile and existing dependencies. No Figma, backend,
  database, real auth, NIC/payment/bank/email service, or real personal data.
- P0 before P1: full customer booking/30-minute hold/expiry/NIC/slip review/
  confirmation/invoice/history + linked admin dashboard. No staff-assisted booking
  creation or movie-content management. Maintain 39/39 original admin modules
  with separate reachable routes, meaningful seed data and representative actions.
- Single mock repository, typed handlers, centralized state/expiry/overlap/quote/
  status/role guards. Use absolute expiry and verify timing at submit. Preserve
  pending-review lock per approved rule. Approval is idempotent and updates all
  linked records once. Use fictional data, masked identity, simulated notifications.
- All uncertain business rules marked TBD or explicitly provisional demo config;
  never claim production approval. If a proposed fallback conflicts with original
  decisions, use approved rule; if material unresolved conflict prevents P0, report
  it and request clarification instead of silently inventing policy.
- Medium/high-fidelity React screens only. Reuse table/form/dialog/card/filter/
  calendar/status components. Light/dark/system, responsive, accessible focus/forms,
  meaningful error/empty/loading states, reduced motion.
- Follow Days 1–3; keep concise status and evidence log. Test core rule units and
  customer/admin browser flows, all 39 routes, themes, mobile/desktop, reset, PDF;
  run existing build/lint/typecheck/tests. Record actual results and disclosed gaps.
- No unnecessary dependencies/overlapping UI kits. Do not delete unrelated code,
  overwrite approved docs, push, publish, or claim production readiness.
- Implementation is permitted only after single consolidated planning approval;
  no sequential phase approvals or redundant wireframe projects.


Day 01 handoff and evidence: docs/DAY01_HANDOFF.md. Baseline documents are archived unchanged under docs/governance.

Day 02 implementation and evidence: docs/DAY02_HANDOFF.md. Continue Day 03 from this source and lockfile; no new planning gate. Keep original requirements and approval history unchanged.

Final prototype: docs/FINAL_DELIVERY_REPORT.md, docs/FINAL_TRACEABILITY.md, docs/CLIENT_DEMONSTRATION.md. Preserve evidence and approvals. No production implementation authorized; all client decisions remain open unless explicitly approved.


## Final Codex delivery (CN-07)
- Preserve existing prototype functionality and unrelated user changes. Read the
  current task and project documentation before each implementation; change only
  explicitly authorized scope. No new major features or dependencies without approval.
- Current handoff: docs/FINAL_DELIVERY_REPORT.md, docs/ACCEPTANCE_REPORT.md,
  docs/MODULE_INVENTORY.md, docs/KNOWN_LIMITATIONS.md and docs/CLIENT_DEMO_GUIDE.md.
  CN-02–CN-06 and archived Day 03 reports are historical evidence, not newer results.
- Customer History (A13) is derived, read-only data; never offer catalogue editing.
  Retain one canonical booking source across customer/admin views.
- Never collect real credentials, identity documents or bank information, send real
  email/SMS, or connect OAuth/payment/database/NIC services. Fixed personas and
  shared demo password are fictional simulation controls, not security mechanisms.
- Run available build/typecheck/tests and relevant browser regressions; report
  missing lint/component suites and failures honestly. Capture UI evidence and
  update essential docs. No formal WCAG or production-readiness claim.
- No destructive Git operations, commits/pushes/merges, publishing or deployments
  without explicit authorization. Delivery ZIP excludes dependencies, caches,
  Git/editor/private directories, temporary files and sensitive material.


## Rapid enhancement continuation (EH01 / WP01)
- Latest owner-approved scope/rules: docs/enhancements/EH_ESSENTIAL_BASELINE.md and
  EH_DECISIONS.md. Q1–Q3 are confirmed provisional demo choices, not production policy.
  Original D-EH01–D-EH11 definitions remain unavailable; do not reconstruct them.
- Current enhancement branch: feat/theater-new-enhancements. Preserve main; no push,
  merge or deployment. WP01 commit explicitly authorized by the rapid EH01 request.
- Shared schema-2 canonical repository/migration/evaluators and asset/layout IDs must
  remain the integration boundary. Preserve old expiry/accepted quotes/invoices and
  identity-policy snapshots. No refund posting through cancellation or adjustment.
- EH-15, EH-18–22 and full EH-23 settings centre remain WP02; do not describe existing
  representative catalogues as completed enhancement engines. See WP01 handoff and
  traceability for actual tests, screenshots, limitations and continuation boundaries.


## EH02 / WP02 continuation
- Latest decisions: docs/enhancements/EH02_DECISIONS.md. Refund approval reserves only;
  explicit authorized completion posts a separate idempotent journal entry. Preserve
  invoices, paid snapshots and active-request policy snapshots. One active request/booking.
- Historical points/redemptions are preserved. New approved-booking events and cumulative
  new-point refund reversals are idempotent; no automatic referral clawback. Indirect
  rewards remain disabled. Never create separate customer/admin financial balances.
- Reuse the canonical schema2 enhancement/business models and shared pricing. Draft and
  published media/content/schedules are distinct. Safe local raster/synthetic video,
  structured text and local CTA destinations only; no unrestricted executable CMS.
- Original enhancement master Section23 fields remain unavailable. Owner authorized the
  fallback in EH02_SETTINGS_REGISTER.md; do not claim exact master-field completeness.
- Current task explicitly authorizes the WP02 commit on feat/theater-new-enhancements.
  No main modification, merge, push, deployment or WP03 packaging in this package.


## EH03 final integration / GitHub delivery
- The latest EH03 task explicitly authorizes a final validated commit and non-force push
  of feat/theater-new-enhancements to origin, with upstream tracking. Preserve main;
  never merge/rebase/reset/force-push to resolve a remote conflict without authorization.
- Current requirements/tests and handoff: enhancements/EH03_FINAL_REPORT.md and
  EH03_ARCHITECTURE_INVENTORY.md under docs. INT-01–INT-20 are the owner-supplied final
  scenario IDs, distinct from the essential baseline's earlier working I01–I20.
- Test requested1920/1440/1366/1024/768/390/360 widths in light/dark, critical workflows,
  role guards and finance/idempotency. Preserve snapshots, both-reservation buffers,
  native accessible labels and one canonical mock repository. No new dependencies.
- Missing master enhancement settings fields remain unverified with authorized fallback;
  keep conditional readiness and explicit limits rather than claiming full completeness.
- Exclude private governance/credentials/sensitive files, ignored evidence/caches/builds/
  dependencies/ZIPs from Git. Preserve local artifacts. Push is source delivery only,
  not website deployment. Stop after the report and verified branch synchronization.

## Full integration recovery — THEATER-NEW-FULL-INTEGRATION-001
- Current task authorizes commit and non-force upstream push only on
  `fix/theater-new-full-integration`. Preserve main and the enhancement branch.
- Read docs/enhancements/FULL_INTEGRATION_REPORT.md for reconciliation and current
  verification. Business storage revision2 upgrades recognized earlier revision1
  additively; stage and validate before commit and verify an original recovery snapshot.
- Never seed/reset as migration fallback. Preserve unknown fields and accepted records.
  Private actual-browser exports and evidence stay ignored and must never be pushed.
- Optional private-fixture tests use THEATER_NEW_RECOVERY_FIXTURE; run in isolated
  storage, never the user's browser profile. Missing master fields remain unverified.

## BF-001 identity / loyalty correction
- Task brief plus owner Missing Requirements Addendum define all14 statuses and25
  named cases. Current branch fix/nic-verification-and-loyalty-rewards is explicitly
  authorized for two correction commits and non-force upstream push only; preserve main.
- Account-level system identity validation is mandatory BEFORE booking initiation/hold.
  System-verified pending-admin and independently admin-approved accounts may book while
  current; rejection/revocation/expiry/blocking requests deny new booking/payment access.
- Never derive account approval from old per-booking flags. Preserve paid bookings,
  invoices and point history; stage/version/validate/backup additive identity migration.
- One loyalty ledger, separate programme/automatic-benefit/reward responsibilities.
  Cancellation alone never reverses points or completes refunds. Explicit completed
  refunds reverse eligible new points cumulatively under existing approved rules.
- Current handoff: docs/bugfixes/BF001_IDENTITY.md, BF001_LOYALTY.md and
  BF001_FINAL_REPORT.md. Test-only approved personas must never enter production seed.

## Owner-authorized backend authentication pilot
- Latest owner approval permits connecting the existing frontend to the FastAPI/GCP Identity Platform backend. Preserve default demo mode and isolate live identities from canonical fictional business records.
- Current integration scope/evidence: docs/AUTH_FRONTEND_INTEGRATION.md. Require HTTPS, server-owned roles, CSRF and in-memory provider credentials. No cloud target was supplied; do not invent deployment values or claim real-provider acceptance.
- Latest owner request authorizes committing and pushing the frontend authentication integration to Mini-Theater on a separate branch. Preserve unrelated local changes.

## BACKEND-INTEGRATION-001 current increment
- Owner authorises frontend/backend task-only feature-branch commits and non-force pushes; preserve main and unrelated UI changes.
- Live business scope/limits: docs/BACKEND_INTEGRATION_REPORT.md and BACKEND_MODULE_INVENTORY.md. Never silently fall back to mock success or map demo personas to provider identities.
- Keep one SQL booking/event source, accepted quote fingerprints, immutable paid snapshots and timestamp countdowns. No production financial/NIC processing. Missing cloud/scanner settings fail closed.
