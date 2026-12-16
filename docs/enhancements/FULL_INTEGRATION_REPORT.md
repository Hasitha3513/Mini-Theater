# Full original and enhancement integration — 16 December 2026

Task THEATER-NEW-FULL-INTEGRATION-001. **CONDITIONALLY READY** for a guided frontend
prototype demonstration. No production readiness or missing-master completeness claim.

## Branch and requirement reconciliation

Verified main `97df72b974dc9af6202bdb924f5e9c1f8bcbabab` is an ancestor of enhancement
`c9a379664fa200d48a29381da7906d766dd9701c`. Divergence main…enhancement:0/3 commits.
Original functionality is included; a merge would add nothing. Integration branch
`fix/theater-new-full-integration` starts at that enhancement HEAD. Main and enhancement
are preserved. Original source, archived governance, delivery reports, EH baseline,
owner decision registers and traceability were inspected. Original enhancement master
Section23 individual fields and D-EH01–11 definitions remain unavailable; owner-approved
fallback remains explicitly partial. No new production policy or dependency was invented.

| Original → enhancement | Canonical implementation | Duplication/conflict/missing | Acceptance |
| --- | --- | --- | --- |
| Public discovery → published rooms/gallery/offers | features/public, enhancements/published, business/published | Original shells retained; publication snapshots extend them; arbitrary uploaded video absent | Existing routes and publication tests pass; bounded media partial |
| Customer account → profile/360/restrictions/benefits/refunds | features/account, enhancements/profile, business/benefits/refunds | One customer ID; fixed simulated credentials, no real account provider | Connected registration/profile and owner/role tests pass |
| Booking → configured hours/closures/buffers/holds/identity | features/booking/checkout, domain/rules and enhancement-rules | Same accepted booking/absolute deadlines; no second booking engine | Fresh and migrated booking/conflict/expiry/review tests pass |
| Prices → scoped commercial/loyalty/code rules | domain/rules, business-rules, enhancement-rules | Historical prices immutable; legacy illustrative catalogues remain labelled | INT-06/07/12/19 pass; no negative/stacked discounts |
| Original39 modules → operational studios | domain/modules, features/admin, enhancements/operations, business/operations |39 original routes retained; shared links extend rather than replace; representative admin catalogues remain | All39 populated routes pass on fresh and actual migrated data; per-module limits below |
| Finance → explicit refund journal | domain/business-rules, mocks/business handlers | One paid invoice and separate idempotent completion journal; cancellation never posts refund | INT-14/15/20 and browser partial refund pass |
| Historical points → versioned event ledger | domain/business-migration/business-rules | Preserve history, mark historical approved bookings processed; no retrospective new awards | Preservation, earning/reversal/duplication tests pass |
| Room presentation → SVG/inventory | features/enhancements/layout-editor, domain/layout | Shared asset IDs; draft/published variants preserved; no seat-level booking | Publish/reference/transfer and keyboard editor tests pass |
| Legacy marketing → CMS/ads/hero | features/business/publisher/published | Legacy examples retained; no parallel operative CMS or remote integrations | Publishing/privacy/rendered media tests pass |
| Settings →16 canonical A–P categories | features/business/settings and existing EH01 editors | Existing configuration reused; original master field list missing | Owner-approved fallback PARTIALLY IMPLEMENTED |
| Original repository → early EH02 → business revision2 | mocks/db, domain/*migration* | Root schema2/enhancement1 retained, business revision explicitly upgraded | Actual failure recovered without reset; details below |
| Shared layouts/theme/providers | app/App/layouts/store, components/ui, styles | One SPA, four layouts, one query client/MSW/storage/theme foundation | Seven viewport/both-theme checks pass |

All39 module routes, actions, sample data and limitations remain recorded in
[MODULE_INVENTORY](../MODULE_INVENTORY.md). All23 enhancement classifications and
boundaries remain in [EH_TRACEABILITY](EH_TRACEABILITY.md). Screen locations and
configuration/API ownership remain in [architecture inventory](EH03_ARCHITECTURE_INVENTORY.md).
No original approved function was removed. Historical representative catalogues are
retained rather than falsely described as production engines.

## Exact migration defect and correction

The actual failing browser export was obtained through the added read-only recovery UI
before migration changes. A byte-identical private copy was verified:28,274 bytes, SHA256
`4bc0b6fd61a44ed70fd559a1ec310ab29196f1df47c12e74851b344acc33cda5`.
It had root schema2, enhancement version1 and business version1. The failure was **not**
a missing-main merge or corrupt JSON. Later EH02 code required fields that earlier
revision1 records never contained, without incrementing the stored business version.

Exactly nine mandatory settings fields were absent: refund.allowFull/allowPartial/
eligibleStatuses/nonRefundableRoomIds; loyalty.discountSelection/stackDiscounts;
referral.rewardType/rewardValueMinor/serviceId. Collections processedBookings and
benefits were also absent. Existing Zod reward defaults were parsed for validation but
never materialized into stored rewards. The generic catch hid these paths.

The correction recognizes supported historical versions, adds only known absent defaults,
preserves defined false/zero/empty values and unknown fields, and sets business.version2.
Missing historical processed-booking markers derive from existing approved invoices and
point-event booking IDs; no financial events or new historical benefits are fabricated.
Existing refund-policy additions use original implicit defaults rather than current
edited settings. Original/EH01 scaffolding follows the existing additive migration.
Unsupported/ambiguous versions or broken saved structures remain blocked for recovery.

Migration runs on a clone, validates configuration/IDs/booking-owner/invoice/point/refund/
asset/layout relationships and financial amounts, then commits the staged result.
Before saving an upgraded repository, storage retains a content-keyed exact original
snapshot and verifies it by reading it back. Failure or collision blocks canonical save.
Legacy recovery keys remain compatible. Malformed input is never replaced by seed data.
The error includes a non-sensitive failure path and offers **Export original saved data**;
Demo tools also exposes this exact-current-repository export. This is a private full-data
recovery export, distinct from settings-only export. Explicit existing super-admin reset
remains a separately confirmed operation; it was not used on the affected browser.

Offline recursive comparison verified every original field, array length/order, stable ID,
booking, quote, invoice, paid amount, points, redemption, history, media/layout and CMS record
unchanged, except the explicit business version transition. Only known defaults were added.
The actual browser then rendered the room workspace; its second export **exactly matched**
the offline migration result. Migration rerun returns false and produces no further changes.
Original6 rooms/3 customers/6 bookings/1 block/3 audit entries were retained. Raw exports
and private evidence remain ignored under docs/evidence/full-integration, excluded from Git.

## Business rules and configuration

[EH_DECISIONS](EH_DECISIONS.md), [EH02_DECISIONS](EH02_DECISIONS.md) and
[settings register](EH02_SETTINGS_REGISTER.md) remain authoritative provisional rules.
No reset of accepted hold deadlines, invoice facts, paid amounts, historical point balances,
programme activation or active policy snapshots. Configured hours/closures/buffers gate
new holds; shared quote precedence and minor-unit lines govern new prices. Refund approval
reserves only; explicit completion posts once and reverses only eligible new points.
Cancellation never completes a refund; indirect referral rewards stay disabled.
Changes remain within the canonical browser repository; no backend/service integration.

## Executed verification

Node24.22.0/npm11.19.1; installed approved dependencies reused, no installation or lock change.

| Check | Actual result |
| --- | --- |
| Production build | PASS; existing Zod annotation and >500KB chunk warnings |
| TypeScript | PASS |
| Vitest fresh |107/107 across6 files; includes8 new migration safeguards |
| Same integration suite on private actual earlier repository |22/22, including all20 named INT scenarios |
| Original browser suite |16 groups PASS; all39 populated routes and complete booking/identity/rejection/resubmission/approval/invoice/notification/finance journey |
| EH02 browser suite |10 groups PASS; refund, publication, all16 settings, benefit/referral UI;56 geometry checks and4 axe scans |
| EH03 browser suite |8 groups PASS;238 geometry checks,28 axe scans, keyboard dialog/editor/gallery, offer placements and media playback |
| Actual-fixture browser suite |5 groups PASS; verified backup/preservation, all39 routes, new booking/payment/invoice/finance, idempotent partial refund and public/customer rendering |
| Requested sizes |1920×1080,1440×900,1366×768,1024×768,768×1024,390×844,360×800; both light/dark |
| Lint / dedicated component runner | Not configured; no passing result claimed |
| Actual original data | Private exact export, offline recursive preservation, visible recovered workspace and byte-equivalent parsed second export PASS |

Initial migrated-fixture scenario run had3 failures because its saved refund/referral
programmes were disabled. Migration correctly retained these false values. Tests now
explicitly activate each programme via the canonical configuration API before exercising
it; all22 pass without altering actual user data. Initial fresh regression also exposed
legacy recovery-key compatibility; retained alongside verified content-keyed snapshots.
The first migrated browser refund test used an unsupported synthetic-document label and
received400; using the existing approved sample selection corrected the test. Its final
five groups pass without loosening application validation.
The browser suites report the previously documented nonfatal MSW registration-update
warning on repeated navigation; expected409/403 negative-test responses are not hidden.
Axe samples do not establish complete accessibility conformance.

## Mandatory cross-module results

Every row was actually executed twice: fresh and migrated private fixture. PASS means
the scenario's configured mock behavior, not complete production functionality.

| ID | Scenario | Fresh / migrated |
| --- | --- | --- |
| INT-01 | Hours/overnight → slots/reservation gate | PASS / PASS |
| INT-02 | Closures → unavailable interval/hold refusal | PASS / PASS |
| INT-03 | Published room → catalogue; drafts private | PASS / PASS |
| INT-04 | Published SVG → customer viewer | PASS / PASS |
| INT-05 | Published room media → gallery DTO | PASS / PASS |
| INT-06 | Future price update, historical price protected | PASS / PASS |
| INT-07 | Offer/date/time-slot/quote eligibility | PASS / PASS |
| INT-08 | Customer restriction → booking denied/history retained | PASS / PASS |
| INT-09 | NIC configuration → new policy, old policy preserved | PASS / PASS |
| INT-10 | Conditions → actionable reservation refusal | PASS / PASS |
| INT-11 | Published advertisement → customer placements | PASS / PASS |
| INT-12 | Member benefit → one nonstacked summary | PASS / PASS |
| INT-13 | Approved booking → direct referral once | PASS / PASS |
| INT-14 | Refund approval reserves without posting | PASS / PASS |
| INT-15 | Explicit refund completion → finance/transactions once | PASS / PASS |
| INT-16 | Published CMS → website; later drafts private | PASS / PASS |
| INT-17 | Hero configuration → homepage DTO | PASS / PASS |
| INT-18 | Hold setting → new expiry; original expiry protected | PASS / PASS |
| INT-19 | Fees/charges/services identical quote/hold/invoice | PASS / PASS |
| INT-20 | Customer/admin/finance/notification/audit synchronization | PASS / PASS |

## Evidence and remaining scope

Private local evidence: docs/evidence/full-integration/{snapshot-metadata,actual-diagnostic,
preservation,browser-preservation,unit-results,migrated-integration-results}.json and
original/, eh02/, eh03/, migrated-browser/ screenshot/result directories. No raw browser
records are included in source delivery. Reproduction: npm run typecheck; npm test;
npm run build. Optional migrated suite: set THEATER_NEW_RECOVERY_FIXTURE to a private
export and run tests/enhancement-integration.test.ts; isolated browser regression is
node tests/migration_browser_e2e.cjs using the same externally provisioned browser tools
as existing suites. Never point automation at the user's browser profile.

Remaining: exact master fields and full production policies unverified; representative
roles/templates/reports/support remain bounded; single-origin single-writer storage,
nonfatal worker-update warning, bundle warning, no formal accessibility certification,
no arbitrary video transcoding/upload, accepted-hold benefit restoration remains absent.
See [KNOWN_LIMITATIONS](../KNOWN_LIMITATIONS.md). No blocking data-loss defect remains
in the tested supported migration path. Future corrupted/unrecognized structures require
export and explicit recovery; no permissive automatic repair or reset is attempted.
