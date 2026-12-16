# Essential Enhancement Planning Baseline — rapid EH01

16 December 2026. Source: owner's conditional approval, latest rapid EH01 brief and
supplied WP01/WP02 requests, plus preserved original prototype requirements. This compact
baseline supplements the unavailable EH00; it does not reproduce or erase that record.
Owner authorization covers frontend-only implementation on `feat/theater-new-enhancements`.
Target: one calendar day. No repeated planning gate. Individual enhancement coverage is
in EH_TRACEABILITY.md; decisions are in EH_DECISIONS.md.

## Requirement register — all 23

| ID | Essential requirement / acceptance | Package |
| --- | --- | --- |
| EH-01 | Photo replace/remove, fictional details/phones/address/identity, preferences/security indicators; customer 360 and reasoned restrictions/history; blocked account cannot reserve | WP01 |
| EH-02 | Configurable new-hold duration/deadline/warning and approved extension behavior; existing timestamps preserved; automatic expiry releases interval | WP01 |
| EH-03 | Create/edit/duplicate/activate/archive/publish rooms with rich metadata, facilities/services/operating conditions and history | WP01 |
| EH-04 | Ordered titled/alt-text galleries, featured image, image/video/layout media; only published customer media | WP01 |
| EH-05 | Genuine native-SVG multi-object layout editor, drag/resize/rotate/layers/grid/snap/pan/zoom/undo/redo/draft/publish; customer read-only published viewer | WP01 |
| EH-06 | Canonical assets/categories/photos/quantity/condition/room transfers/stock/maintenance/history; stable layout asset references | WP01 |
| EH-07 | Admin search/detail/notes/history and eligible modifications/reschedule/cancel/complete; validate overlap and preserve financial snapshots | WP01 |
| EH-08 | Customer date/time availability and admin historical day/week/month/timeline/room schedules, closures and promotion markers | WP01 |
| EH-09 | Central business/room/day schedules, multiple/overnight intervals, breaks/buffers/closures and impact warnings; never silently cancel confirmed bookings | WP01 |
| EH-10 | Published eligible date/time/room/segment offers reflected on website/rooms/calendar/slots; deterministic compatibility | WP01 |
| EH-11 | Hourly/fixed-duration/category/peak/season/event pricing, dates/priorities/preview/conflict validation; immutable accepted amounts | WP01 |
| EH-12 | Mandatory/optional fixed/percentage/conditional fees, dates and itemized quote/invoice | WP01 |
| EH-13 | Pre-booking duration/guest/equipment charges; post-confirmation proposals cannot alter historical invoice | WP01 |
| EH-14 | Service categories/media/prices/quantity/room applicability/activation/mandatory selection, quote and invoice integration | WP01 |
| EH-15 | Requested→review/info→approve/partial/reject→processing→explicit completion/cancel refund lifecycle; remaining-refundable cap and exactly-once ledger | WP02 |
| EH-16 | Configurable synthetic identity fields/evidence/review/validity/reverification/history; mandatory payment gate retained | WP01 |
| EH-17 | Typed ordered/effective booking conditions and actionable messages; no executable rule code or disabled integrity guards | WP01 |
| EH-18 | Published targeted scheduled advertisements/formats/placements/priority/frequency and simulated metrics | WP02 |
| EH-19 | Configurable tiers/earn/redeem/expiry/benefits/usage and no duplicated points | WP02 |
| EH-20 | Referral tree/direct eligibility/history, no self/cycle/duplicate rewards; indirect financial rewards disabled | WP02 |
| EH-21 | Structured CMS blocks/drafts/preview/publish/schedules/versioning consumed by public pages; no script/HTML injection | WP02 |
| EH-22 | Published responsive multimedia hero modes/media/CTA/transitions/schedule with reduced motion | WP02 |
| EH-23 | One typed configuration foundation now; full A–P settings centre, validation/history/import/export/reset in WP02 | Both |

## Twenty cross-module integration scenarios

These are working acceptance IDs I01–I20, not a reconstruction of an unavailable
historical scenario register. Each requires actual test evidence before marked passed.

| ID | Integration / expected invariant |
| --- | --- |
| I01 | Customer edits profile/photo → same customer in admin 360 and navigation |
| I02 | Admin restricts customer with reason → new booking denied; history retained |
| I03 | Admin changes hold policy → new holds use it; existing expiry unchanged |
| I04 | Expired unsubmitted hold → availability released; submitted review remains protected |
| I05 | Publish room/media → customer catalog/detail/gallery update; drafts hidden |
| I06 | Publish layout → read-only customer SVG viewer; draft edits remain private |
| I07 | Asset transfer/stock/maintenance → room inventory/layout links remain referentially valid |
| I08 | Business/room/overnight hours → customer slots and admin calendar agree |
| I09 | Closures/buffers/maintenance → overlaps blocked; confirmed-impact preview without silent cancellation |
| I10 | Eligible published offer → website/room/date/slot and shared quote agree |
| I11 | Price/fee/charge/service config → itemized quote; reserve compares accepted snapshot |
| I12 | Future config/profile/room edits → confirmed booking/invoice amounts and facts unchanged |
| I13 | Identity requirements/review → pending/fail/resubmit and mandatory payment gate |
| I14 | Booking conditions → consistent UI/mock refusal and actionable message |
| I15 | Authorized reschedule/cancel/complete/notes → history/calendar consistent; no overlapping allocation |
| I16 | Payment submission/reject/correction/approval → customer/admin/invoice/transaction/notification/dashboard sync once |
| I17 | WP02 refund approval ≠ completion; explicit completion posts once and preserves invoice |
| I18 | WP02 earn/redeem/referral qualification → single event ledger; no duplicate points/rewards/cycles |
| I19 | WP02 CMS/ad/hero publication → scheduled public rendering; drafts never exposed |
| I20 | Migrate/reset/config save → one canonical repository, safe version/history, all 39 original modules and role guards retained |

## Categories and essential rules

**Previously approved requirements:** original 39 modules, online customer booking only,
frontend React stack, fictional data, mandatory synthetic identity gate, timestamp holds,
canonical records, no real integrations. Owner now authorizes this essential baseline
and independent implementation while material questions are answered.

**Confirmed rules:** default hold 30 minutes; existing reservation expiry retained;
accepted financial/invoice facts immutable; no individual-seat/staff-assisted booking;
customer/admin synchronized; blocked users cannot create bookings. WP02 refund approval
and cancellation are separate from explicit exactly-once refund completion.

**Non-configurable integrity:** finite validated values, integer minor-unit money,
role/ownership checks, no past/overlapping booking or capacity violation, no duplicate
approval/refund posting/reward, no sensitive real documents, no unsafe executable rule or
CMS content, no configuration bypass of identity/payment/financial safeguards.

**Provisional noncritical defaults:** native SVG (no dependency); room measurements in
metres and SVG logical units; 0.5m grid; generated local fictional images; explicit upload
consent, raster-only previews with small browser-storage bounds; generic asset categories;
draft-first publication; inactive new commercial rules; unchanged existing seed/rules at
migration. These are demo/technical defaults, not production policy.

**Confirmed prototype choices:** owner selected proposed Q1/Q2/Q3 in EH_DECISIONS.md
on 16 December 2026. Implement the versioned canonical migration, reservation/booking
policy and deterministic pricing as provisional configurable demo rules. Original
D-EH01–D-EH11 definitions remain unavailable; no production policy approval is implied.

**Deferred production:** actual authentication/RBAC security, transactional database,
cloud media, external identity/banking/payments/email/SMS, legal tax/refund policy,
privacy/retention, real benefits/payouts, enterprise hosting/security/AT certification.

## Shared models and architecture

Proposed extension of existing canonical Database/Customer/Room/Service/Booking records:
versioned configuration; customer profile/restriction events; room publication/media;
structured Layout draft/published versions; Asset inventory/activity; typed schedule,
pricing/fee/charge/offer/condition/identity settings; booking change events. Refund/payment
snapshots and published content contracts must be reusable by WP02, not duplicated stores.

Domain evaluators remain outside UI, with Zod-validated MSW commands, synchronous latest
repository reads before mutation, query invalidation and existing storage-event sync.
Migration must preserve prior booking/invoice objects and deadlines, retain recoverable
prior data and reject malformed input instead of silently resetting it. Native SVG layout
objects may reference asset IDs; viewer cannot reserve individual seats.

Availability uses interval containment plus closures/maintenance/buffers and existing
locks; customer dates cannot be past; admin history remains visible. Pricing/deadline
changes follow owner-confirmed Q1/Q2 provisional choices; initial configuration reproduces current totals.
WP02 refund model must cap remaining approved paid amount; completed-refund journal
entries are separate from immutable invoices and may post exactly once only on completion.

## Evidence and completion

Run existing build/typecheck/37 baseline tests and focused new domain/MSW/browser tests;
verify critical integrations, both themes, representative mobile/desktop, screenshots,
SVG keyboard/pointer/viewer behavior and all 39 routes. Lint is currently unavailable.
Update traceability/handoff with passed, failed, partial and deferred status; never mark a
UI-only/editor mock as persisted/publicly integrated. Commit validated WP01 changes only
on the authorized branch; do not push/merge main or synchronize remotely before WP03.


## EH02 execution addendum

Owner subsequently approved detailed provisional refund/benefit rules and temporary
Section23 fallback; see EH02_DECISIONS.md and EH02_SETTINGS_REGISTER.md. WP02 extends
the same canonical foundation. Current coverage/evidence is in EH_TRACEABILITY.md and
EH_WP02_HANDOFF.md; original D-EH definitions and exact master settings remain pending.
