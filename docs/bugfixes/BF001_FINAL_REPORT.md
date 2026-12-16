# THEATER-NEW-BF-001 — final correction report

**CONDITIONALLY READY for guided frontend demonstration.** BF-001 named acceptance
cases all pass at the simulated boundary; production security/identity is not implied.
Task brief and owner Missing Requirements Addendum govern the exact14 states, hierarchy
and25 scenarios. No original requirement IDs or production approvals were invented.

## Baseline, scope and root causes

Verified local/origin integration baseline baccb7a77b292c8308c32a2317b080049e9eaca4.
Created fix/nic-verification-and-loyalty-rewards from it with clean initial worktree.
Main and enhancement/full-integration branches were preserved; no rebuild/replacement,
backend, dependency installation or framework change. Commit/push only this authorized
branch; no merge, force push, deployment or delivery ZIP.

NIC previously belonged to a booking: reserve created its timed hold before NIC checks,
route protection checked persona/email only, the customer identity screen required an
existing reservation, and user-selected outcomes could satisfy booking-level verification.
BF-001 explicitly supersedes that workflow. Loyalty/reward records already shared one
ledger, but both customer routes and admin shortcuts presented undifferentiated screens.

## Implemented corrections

- Customer Identity Verification Centre: required profile progress,14-status lifecycle,
  controlled fictional OCR, extracted name/NIC/birth date/gender/address/type, normalized
  comparison, mandatory/optional rule outcomes and expected/actual values, document sides,
  JPG/JPEG/PNG/PDF/type/size checks, quality scenario, local preview/replacement, history,
  resubmission, administrator status and expiry. Never auto-overwrites profile: explicit
  matching-sample action is clearly labelled and consent gated.
- Account-level reusable system approval independent of admin approval. Structured
  age18 provisional default, correct birthday boundaries, matching/format/profile/document/
  type/email rules, priorities, effective periods, activation, failure messages, preview
  and modification history. No executable rule code or real OCR/authentication provider.
- Protected /book, checkout and payment-correction routes redirect to identity centre
  with a restricted local return path. Canonical reserve refuses before creating a hold;
  bank/slip/payment approval recheck current account eligibility. Public browsing stays
  available. Valid pending-admin and approved identities can book; review-in-progress is
  conditional on current system evidence. Rejection/revocation/expiry/profile/rule changes
  block new protected operations. Paid history is not automatically cancelled.
- Admin A14 owns summary/search/filter/profile links, synthetic evidence/extraction/
  comparisons/history, independent start/approval/rejection/info/resubmission/note/revocation
  decisions with reasons and fixed super-admin guards. Historical pending booking review
  can reuse its actual owner's newly valid account evidence, never another customer's.
- Unified Customer Loyalty & Rewards domain with exact supplied admin/customer hierarchy.
  Programme/tier/earning/expiry forms reuse existing canonical configuration; rewards have
  separate catalogue/categories/eligibility/availability/limits/validity/activation editing.
  Customer automatic membership benefits are distinct from explicit point-cost redemption.
  Existing routes remain or redirect; all39 original admin routes remain reachable. Both
  current and legacy redemption endpoints delegate to one command; legacy retries use
  a deterministic request identity unless a new explicit key is supplied.
- One point balance/event ledger. Stable booking awards and request-key redemptions/
  adjustments, insufficient-point/eligibility/availability checks, no duplicate debit,
  configurable future earning/tier benefits, preserved historical awards/redemptions,
  approved nonstacked discounts and cumulative new-point refund reversals. Cancellation
  alone does not reverse points or post a refund. Referral rules stay unchanged.

Workflow/state/rule details: [BF001_IDENTITY](BF001_IDENTITY.md).
Hierarchy, data model, defaults and financial boundaries: [BF001_LOYALTY](BF001_LOYALTY.md).

## Existing data preservation

A version1 identity extension is added through the existing cloned/validated migration
and verified-original storage backup. Root schema2 and business2 stay unchanged. Existing
legacy booking flags never grant account approval without supporting system evidence.
Ambiguous accounts start NOT VERIFIED with a migration-history explanation. Registered
accounts acquire their record on submission. Unknown/invalid saved identity data blocks
safely; no automatic seed replacement, reset or history deletion.

An isolated migration of the private actual-browser export from the preceding integration
verified every original top-level field recursively unchanged:6 bookings,3 customers,
all invoices/financial snapshots, points/redemptions, configuration, layouts/media/CMS.
Only identity version1 was added. Legacy accounts remained unverified; second migration
returned false. Raw private exports stayed ignored, outside Git. Focused tests also cover
idempotency, original backup/quota failure, bad structures and preserved financial records.
Optional loyalty fields require no balance rewrite or destructive migration.

## Individual mandatory acceptance results

PASS below is actual Vitest/MSW/domain execution, with rendered browser evidence for the
connected gate/verification/booking/admin/reward journeys. It is not a production claim.

| ID | Executed scenario | Result |
| --- | --- | --- |
| TC-NIC-01 | newly registered customer cannot create a hold | PASS |
| TC-NIC-02 | incomplete personal profile cannot verify | PASS |
| TC-NIC-03 | supports synthetic JPEG PNG PDF and rejects file size/type violations | PASS |
| TC-NIC-04 | displays controlled extracted identity fields | PASS |
| TC-NIC-05 | significant profile/document mismatch fails without overwriting profile | PASS |
| TC-NIC-06 | minimum age uses correct birthday boundaries | PASS |
| TC-NIC-07 | administrator modifies structured rules and previews without writing | PASS |
| TC-NIC-08 | all mandatory checks grant system approval independently of admin | PASS |
| TC-NIC-09 | system-approved customer can reserve while admin review is pending | PASS |
| TC-NIC-10 | independent administrator review and full approval recorded | PASS |
| TC-NIC-11 | rejection/revocation immediately blocks new holds without cancelling paid history | PASS |
| TC-NIC-12 | no countdown or temporary record before successful verification | PASS |
| TC-NIC-13 | valid verification reused for subsequent bookings | PASS |
| TC-NIC-14 | direct service calls cannot bypass gate or access bank/slip | PASS |
| TC-NIC-15 | critical identity change invalidates approval | PASS |
| TC-LR-01 | programme, benefits and rewards have distinct responsibilities in one domain | PASS |
| TC-LR-02 | both customer projections use one canonical points balance | PASS |
| TC-LR-03 | approved booking awards once, with configurable whole-point earning | PASS |
| TC-LR-04 | administrator creates a categorized redeemable reward | PASS |
| TC-LR-05 | eligible customer redeems available reward | PASS |
| TC-LR-06 | insufficient points reject without creating debit | PASS |
| TC-LR-07 | automatic membership benefits are separate from redeemable catalogue | PASS |
| TC-LR-08 | redemption debits once and retains idempotent history | PASS |
| TC-LR-09 | migration preserves existing balances, awards, redemptions and invoice snapshots | PASS |
| TC-LR-10 | only explicitly completed refund reverses new points; cancellation alone never posts | PASS |

## Build, regressions and visual evidence

- npm run typecheck: PASS. npm run build: PASS. Existing Zod annotation and large main
  chunk warnings remain; no dependency/lockfile changes.
- npm test:139/139 tests across8 files, including all25 named acceptance cases and
  additional normalization, age boundary, owner, expiry, data preservation, tier benefit,
  reward/adjustment idempotency and existing cross-module/financial regressions.
- ESLint and dedicated component runner remain unconfigured; no passing results invented.
- Historical booking tests now explicitly prepare approved test personas, separate from
  production seed. Obsolete post-hold expectations were changed to the newly authorized
  account gate. New tests independently verify unverified registration/route/service denial.
- Browser suite tests/bf001_browser_e2e.cjs runs in isolated storage against compiled
  preview, never resets the user's browser. It covers actual direct-route refusal/no
  countdown, mismatch, PDF selection/preview/replacement, system approval, resumed room/
  services/summary/hold/payment, independent admin and payment approval, reward creation/
  redemption, original39 routes and customer/admin responsive/theme/accessibility samples.
- Screens sampled at1440×900,768×844,390×844,360×844; admin1440/360×900, light and dark.
  Current screenshot/result evidence is local and ignored under docs/evidence/bf001/browser.
  Raw exports are private and excluded from source delivery. Sampled axe does not establish
  complete WCAG conformance, screen-reader or physical-device certification.

Initial browser execution exposed an OCR select missing an explicit automation-friendly
accessible label and small loyalty summary touch targets; both corrected. The legacy redemption endpoint
was also reconciled to prevent tier/availability bypass or repeated unkeyed debits. A legacy review
fixture initially verified the wrong customer; final test checks refusal for that account
and success only after the true owner validates. Previous nonfatal MSW registration-update
warnings and expected403/409 negative-test responses remain disclosed, not suppressed.
Final browser counts and Git synchronization are verified at delivery below/in chat.
Older CN/EH browser scripts retain their historical post-hold workflow and were not
reported as current BF-001 passes; use the new BF-001 suite for this superseding flow.

## Changed files and documentation

Application: identity domain/model/migration, identity mock/client/customer/admin screens,
canonical booking/payment gates and compatible checkout flow, unified loyalty navigation/
admin/customer views, shared benefit/redemption/adjustment rules and responsive targets.
Tests:19 focused identity cases,13 loyalty cases, explicit approved regression fixtures,
adapted older tests and isolated browser suite. Essential README, AGENTS, scope/stack,
module inventory, acceptance/limitations/delivery records and client demo guide updated.

## Remaining limitations and demonstration sequence

Guided simulation only. Controlled OCR fixtures do not read real NIC information. Selected
file bytes are transient local previews; admin sees synthetic fixture/metadata rather than
retained uploads. Fixed personas/browser storage are not authentication/security. Rule
revision changes conservatively require fresh validation. Member history/reports derive
current tiers and event ledgers, not complete historical BI. Optional birthday/multiplier/
service defaults are provisional; no retroactive awards or unconditional entitlement.
Previous single-origin/writer, accepted-benefit restoration, master-field reconciliation,
MSW/bundle and accessibility limitations remain in KNOWN_LIMITATIONS.md.

Demo: login → attempt booking (blocked, no hold) → Identity Centre → fictional consent →
explicit matching profile/front/back samples → simulated validation → resume intended
booking → hold/countdown → sample payment → admin identity review → payment approval →
customer confirmation/invoice. Then admin loyalty hierarchy/reward creation → customer
automatic benefits versus explicit redemption → shared points and history. Revocation,
expiry, mismatch and underage cases demonstrate the blocking branches. No user-data reset
is needed. Keep all customer/admin actions on the same localhost origin.


## Final browser outcome and screenshots

10 workflow groups PASS;32 root-overflow geometry checks and24 sampled axe scans PASS.
No BF-001 browser failure remains. Representative local screenshots:

- docs/evidence/bf001/browser/01-unverified-booking-gate.png
- docs/evidence/bf001/browser/02-mismatch-validation.png
- docs/evidence/bf001/browser/03-system-verified.png
- docs/evidence/bf001/browser/04-admin-identity-review.png
- docs/evidence/bf001/browser/06-customer-loyalty.png
- docs/evidence/bf001/browser/view-identity-dark-360.png
- docs/evidence/bf001/browser/admin-rewards-light-1440.png
- docs/evidence/bf001/browser/admin-programme-settings-dark-360.png

Visual review corrected the desktop hierarchy to sidebar/content columns and scoped
programme configuration to loyalty-only controls while reusing the shared centre.
The final browser run includes programme-settings desktop/mobile light/dark checks.

## Source delivery record

NIC commit: cbb9ebed (fix: enforce NIC verification before booking and reservation creation).
Final requested loyalty commit also includes browser-discovered identity/checkout followups,
shared documentation and final acceptance evidence references. Its exact SHA and upstream
synchronization are verified in the delivery response, rather than a self-referential hash.
No raw recovery export, screenshots, dependencies or generated build is staged for Git.

Changed source/document/test files across both correction commits:

- AGENTS.md
- README.md
- docs/ACCEPTANCE_REPORT.md
- docs/CLIENT_DEMO_GUIDE.md
- docs/FINAL_DELIVERY_REPORT.md
- docs/KNOWN_LIMITATIONS.md
- docs/MODULE_INVENTORY.md
- docs/PROTOTYPE_SCOPE.md
- docs/TECH_STACK.md
- docs/bugfixes/BF001_FINAL_REPORT.md
- docs/bugfixes/BF001_IDENTITY.md
- docs/bugfixes/BF001_LOYALTY.md
- src/app/App.tsx
- src/app/layouts.tsx
- src/domain/business-model.ts
- src/domain/business-rules.ts
- src/domain/enhancement-migration.ts
- src/domain/enhancement-model.ts
- src/domain/identity.ts
- src/domain/model.ts
- src/domain/rules.ts
- src/features/account.tsx
- src/features/booking.tsx
- src/features/business/benefits.tsx
- src/features/business/loyalty-admin.tsx
- src/features/business/loyalty-navigation.tsx
- src/features/business/operations.tsx
- src/features/business/settings.tsx
- src/features/checkout.tsx
- src/features/enhancements/operations.tsx
- src/features/enhancements/settings.tsx
- src/features/identity/admin.tsx
- src/features/identity/centre.tsx
- src/lib/identity-api.ts
- src/mocks/business-finance-handlers.ts
- src/mocks/enhancement-handlers.ts
- src/mocks/handlers.ts
- src/mocks/identity-handlers.ts
- src/styles.css
- tests/bf001_browser_e2e.cjs
- tests/business.test.ts
- tests/enhancement-integration.test.ts
- tests/enhancements.test.ts
- tests/identity.test.ts
- tests/loyalty-reconciliation.test.ts
- tests/msw.test.ts
- tests/rules.test.ts
- tests/verified-fixture.ts
