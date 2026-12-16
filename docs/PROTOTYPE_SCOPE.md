# Prototype scope

Historical CN-07 final delivery (see the EH01 update below for current extensions). Existing frontend preserved; no new major features. All behavior is
fictional and browser-local. “Fully simulated” means the specified demo behavior works,
not a real business service or production-approved policy.

| Area | Implemented prototype behavior | Boundary |
| --- | --- | --- |
| Public website | Home, rooms/search/filter/detail/photo dialog/availability, offers, loyalty/referral information, about, FAQ/help/contact and policy pages | One generated concept photo per room; no catalogue-wide availability search or approved legal copy |
| Accounts | Fictional registration, email/password/Google simulation, verification/recovery/reset, session, name/preferences | No real provider, credential recovery, avatar/identity editor or sensitive data |
| Booking | Date/start, 1–4h duration, capacity/guests, add-ons, quote/code, absolute 30-minute hold/countdown/reload recovery, expiry/conflict | Provisional LKR/Colombo rules, fixed demo hours/increments; no distributed concurrency guarantees |
| Identity/payment | Synthetic pending/fail/pass NIC gate, invalid bank instructions, sample/local preview, proof validation, pending review | No actual verification, transfer or retained real documents |
| Review/records | Reasoned reject/request info/correct/resubmit/approve/close; unique immutable sample invoice/PDF; shared booking/payment/transaction/notification/finance updates | Correction retains interval until explicit closure; no production retry/refund/tax/completion/no-show policy |
| Customer portal | Dashboard/history/payments/transactions/invoices/identity/notifications/profile/preferences/support, points/rewards/referral/offer views | Some secondary fields, support conversation and attribution are representative |
| Administrator | All 39 original routes and meaningful mock records; shared operational controls, search/detail/CSV, finance/charts/calendar and representative catalogues | Read-only derived Customer History; many P1 catalogues do not drive a production engine |
| Demo controls | Fixed customer/admin/reviewer roles, expiry/clock controls, rejected NIC/payment branches, notifications and reset | Not real RBAC/authentication; one origin and one writer session recommended |
| UI | Responsive layouts, shared tokens, light/dark/system, keyboard/focus/dialog behaviors, reduced motion | Targeted Chromium/axe checks only; not formal accessibility certification |

## Deliberately not implemented

Real databases/auth/OAuth/NIC/payment/bank/email/SMS, enterprise security/privacy,
transactional multiuser booking, legal tax/accounting/refunds, production integrations,
configurable complex pricing/eligibility/RBAC/CMS/media/campaign attribution and hosting.
No staff-created booking or movie-content management is authorized by this prototype.

Historical approvals and the open production decision registers remain unchanged.
See MODULE_INVENTORY.md for individual module classifications and KNOWN_LIMITATIONS.md
for unresolved issues. Do not present representative catalogue saves as full automation.


## EH01 / WP01 current extension

The historical table above describes the CN-07 baseline. EH01 supersedes its fixed-hour,
profile/media/calendar and pricing limitations at bounded demo depth: full synthetic
profiles/360/restrictions; configured new holds and identity requirements; room draft/
publication/galleries; real native SVG editor/published viewer; canonical asset inventory;
reasoned booking operations; day/week/month/timeline/room calendars; operating hours/
closures/buffers; deterministic scoped prices/offers/fees/charges/services/conditions.
Accepted quotes/deadlines/invoices remain protected. No refund posting or real service.
Video is a synthetic storyboard, not uploaded playback. Full coverage and specific
limitations are in enhancements/EH_TRACEABILITY.md and EH_WP01_HANDOFF.md.

EH-15 and EH-18–22 plus full EH-23 A–P configuration centre remain WP02. Only the
shared typed configuration/migration/evaluator foundation is delivered for EH-23.


## EH02 / WP02 current extension

EH-15, EH-18–22 now have connected bounded frontend simulations: refund requests/review/
explicit completion and separate financial journal; targeted scheduled advertisement
publication; configured loyalty earning/redemption/expiry/bonus/fixed/service benefits;
referral hierarchy and direct paid-booking qualification; structured CMS; seven-mode
published hero with local synthetic video. Both customer/admin records remain canonical.

All16 EH-23 settings categories are represented with actual integration or labelled
simulation. Exact master-field completeness remains unverified because original
Advanced System Settings §23 is unavailable; owner authorized the provisional fallback.
See enhancements/EH02_SETTINGS_REGISTER.md and EH_WP02_HANDOFF.md. No production
backend, integrations, actual refunds, indirect rewards or external publication.
Earlier WP01/CN scope tables are historical and superseded only by these explicit updates.


## EH03 final scope/readiness

The final task authorizes critical integration/UI/accessibility corrections, requested
seven-width validation, explicit INT-01–INT-20 acceptance, essential docs and non-force
GitHub branch delivery, with main preserved. Current readiness is CONDITIONAL for this
expanded guided demonstration: broader room-media upload and original enhancement master
individual-field reconciliation remain partial/unverified. No production/deployment
scope added. Consult enhancements/EH03_FINAL_REPORT.md for the current evidence rather
than treating historical CN-07/EH01/EH02 counts as fresh acceptance.


Full integration recovery preserves original39 modules and all23 bounded enhancement
representations. Actual historical business version1 data upgrades to version2 without
reset; fresh and actual-fixture integration evidence is in enhancements/FULL_INTEGRATION_REPORT.md.
Original master settings fields remain unverified; no production scope expansion.


BF-001 replaces post-hold NIC verification with mandatory customer account system
validation before booking.14 statuses, independent administrator review, reusable expiry,
critical-data invalidation, structured rules and safe additive migration are simulated.
Loyalty, automatic membership benefits and redeemable rewards share one canonical domain
and balance with distinct navigation/responsibilities. No production integration added.
