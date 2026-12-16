# EH01–EH03 enhancement traceability — 16 December 2026

Essential baseline, Q1–Q3 and EH02_DECISIONS.md owner replies govern these packages. Original D-EH01–11
are still unavailable; this is a working acceptance register, not reconstructed approval.
Base: `97df72b974dc9af6202bdb924f5e9c1f8bcbabab`. Branch: `feat/theater-new-enhancements`.

“Fully simulated” covers the bounded behavior below, never a production service.

| ID | Coverage / implemented behavior | Evidence / boundary |
| --- | --- | --- |
| EH-01 | FULLY SIMULATED — synthetic profile/photo/phones/address/NIC, consent, preferences/security indicators, customer 360, reasoned restrictions | Unit/request + browser profile/360/restrict/reactivate; password remains demo1234 |
| EH-02 | FULLY SIMULATED — new-hold settings, absolute countdown/recovery/warning/expiry, old timestamps protected | Unit/request + browser 45-minute hold; extensions disabled by confirmed provisional choice |
| EH-03 | FULLY SIMULATED — room create/draft/edit/duplicate/publish/archive, rich metadata/dimensions/services | Unit/request + room studio/browser publication; categories are editable labels, not a separate taxonomy engine |
| EH-04 | PARTIALLY IMPLEMENTED — ordered titled/alt galleries, featured/role/media metadata, published-only visibility | EH03 publishes/plays the existing original synthetic WebM in room galleries, with image roles/metadata/order preserved; arbitrary video upload/transcoding remains absent |
| EH-05 | FULLY SIMULATED — native SVG object types, multi-select/drag/resize/rotate/duplicate/layers/grid/snap/pan/zoom/fit/undo/redo/variants/draft/publish/viewer | Browser verifies actual object coordinates/dimensions/count, persistence and viewer; no individual-seat reservation |
| EH-06 | FULLY SIMULATED — asset photo/category/stock/condition/room/history, linked inventory IDs and transfer/quantity protection | Unit/request + browser inventory and protected transfer; no procurement/accounting automation |
| EH-07 | FULLY SIMULATED — searchable sortable operations, notes/history, unpaid unsubmitted reschedule, cancel/complete, adjustment proposals | Unit/request + browser reschedule/cancellation/invoice preservation; proposals never post money |
| EH-08 | FULLY SIMULATED — customer date states/offer markers/slots; admin historical day/week/month/timeline/room views | Unit/request + five-view browser navigation; representative calendar, not external scheduling service |
| EH-09 | FULLY SIMULATED — business/room/day/date multi-period/overnight/buffer schedules, closures/events/breaks and change impact warnings | Unit/request covers adjacent-buffer impact and closures; browser overnight/closure; acknowledgement preserves bookings |
| EH-10 | FULLY SIMULATED — published date/time/room/segment/tier/scope offers with shared quote eligibility, including matching slot annotations | Unit/request + evening offer on room/calendar/quote; reserved-use limits are not refunded automatically |
| EH-11 | FULLY SIMULATED — prioritized scoped hourly/fixed-duration prices, effective/peak/season/event criteria and active-config preview | Unit/request monetary precedence/conflicts; no unsaved-draft quote engine |
| EH-12 | FULLY SIMULATED — mandatory/optional fixed/percentage fees with eligibility and itemized quote/invoice | Unit/request arithmetic + browser shared payment/invoice regression; fictional zero tax retained |
| EH-13 | FULLY SIMULATED — conditional duration/guest/equipment charges and protected adjustment proposals | Unit/request; proposals are deliberately nonfinancial |
| EH-14 | FULLY SIMULATED — service categories/photos/prices/quantity/rooms/activation/mandatory/basis | Unit/request mandatory/optional pricing; shared reusable CRUD |
| EH-15 | FULLY SIMULATED — own paid-invoice requests, full/partial, synthetic evidence/history/notifications, all9 lifecycle states, policy snapshot, reasoned review/info/resubmit/reject/cancel/process/explicit completion | Domain/MSW + connected browser; capped reservations, idempotent separate refund journal, preserved invoice; no real payout |
| EH-16 | FULLY SIMULATED — configurable synthetic fields/documents/review/validity/correction, history and mandatory payment gate | Unit/request + browser manual identity approval→payment→invoice; no actual identity files |
| EH-17 | FULLY SIMULATED — typed scoped/effective prioritized conditions and actionable refusal | Unit/request + browser profile condition; no executable rules or disabled integrity checks |
| EH-18 | FULLY SIMULATED — image/video/animated/slideshow/carousel/hero/banner/popup formats, draft/preview/schedule/publish/unpublish/archive/duplicate/order, local CTA/audience/placement/priority/frequency | Connected home/room/dashboard renderer and simulated session/day-deduplicated metrics; local sample video only |
| EH-19 | FULLY SIMULATED — configured tiers/earning/expiry/bonus/reward eligibility/validity/limits, protected historical points, stable new awards, fixed/service benefit grants, nonstacked pricing, usage history | Domain/MSW + customer browser redemption; reversal obligation and incremental refund reversals; no actual cash benefits |
| EH-20 | FULLY SIMULATED — direct/indirect visualization, expand/collapse/search/profile/history, scoped customer visibility, direct qualification/reward configuration and anti-self/cycle/duplicate/depth | Domain/MSW + browser hierarchy; approved paid booking required; indirect rewards locked off and refund-affected referrals flagged only |
| EH-21 | FULLY SIMULATED — structured text/image/video/gallery/feature/banner/carousel/testimonial/FAQ/CTA blocks across required page/navigation/footer destinations; draft/order/visibility/preview/scheduled publication/history | Domain/MSW + browser published About and later-draft privacy; safe text/local media/routes, no executable source or unrestricted HTML |
| EH-22 | FULLY SIMULATED — seven hero modes, text/CTA/desktop/mobile assets, ordered image/video slides, overlay/alignment/duration/transition/autoplay/loop/indicators/schedule/activation and actual homepage publication | Browser actual silent synthetic WebM playback/muted/reduced-motion gate, preview and homepage screenshot; no uploaded arbitrary video/transcoding |
| EH-23 | PARTIALLY IMPLEMENTED — all16 A–P categories, canonical EH01 config/record reuse, provisional fields, search/validation/save/discard/default draft/preview/history/import/export/reset/unsaved warnings | Owner-authorized fallback, EH02_SETTINGS_REGISTER.md lists actual fields; exact original master Section23 individual-field completeness UNVERIFIED |

## Working integrations I01–I20

| IDs | Result / evidence |
| --- | --- |
| I01–I07 | Passed bounded domain/request and connected browser cases: profile/360, restriction, hold policies, expiry, publication, layouts, assets |
| I08–I09 | Passed overnight/closure browser and unit coverage, buffer-conflict impact guard; acknowledged changes preserve accepted bookings |
| I10–I12 | Passed room/calendar/quote offer integration, deterministic fee/charge/service calculations and protected accepted snapshots |
| I13–I16 | Passed configurable manual identity/payment gate, condition refusal, eligible reschedule, canonical approval/invoice/cancellation and original workflow regression |
| I17 | EH02 domain/request and browser: approval does not post; explicit completion posts once, caps remaining paid amount and preserves invoice |
| I18 | EH02 domain/request + browser benefits/hierarchy: stable award/redemption/qualification events, anti-self/cycle/depth and cumulative new-point reversal; indirect rewards off |
| I19 | EH02 domain/request + browser: published CMS/ad/hero rendering, later-draft privacy, schedules/targeting, safe local media and simulated metrics |
| I20 | Passed additive migration/recovery/reset/role guards and original 39-route regression |

These working IDs originate in the essential baseline, not the missing historical scenario register.
See EH_WP01_HANDOFF.md for historical WP01 evidence and EH_WP02_HANDOFF.md for current commands, results, corrections and limits.

WP01 commit: `10fb853032a197e20ff0dea6db8fb121e4bd95cc`. WP02 latest evidence and exact commit resolution are in EH_WP02_HANDOFF.md. These are prototype-depth classifications, not production acceptance.

## EH03 final acceptance overlay

The owner now supplied authoritative **INT-01–INT-20** definitions. They are distinct
from the earlier working I01–I20 index above. All20 have explicit named MSW request/domain
acceptance cases in tests/enhancement-integration.test.ts; current results, browser checks,
seven-viewport coverage and readiness are recorded in EH03_FINAL_REPORT.md.

EH03 adds grouped navigation, real existing synthetic-video playback in room galleries,
consistent offer markers using persona/base value/shared clock, both-allocation buffer
protection, explicit room error headings/return actions and contrast-aware SVG labels.
No missing historical master fields or production approvals were reconstructed. EH-04
remains partial at broader media-management depth, and EH-23 remains partial/unverified
for exact original settings fields. All other rows describe bounded mock functionality,
not every possible original requirement/action permutation or a production completion.


## Full integration revalidation

Integration branch fix/theater-new-full-integration preserves this coverage and its
partial/unverified boundaries. All20 named INT scenarios pass on both fresh and actual
earlier browser data after additive migration; original39 routes are retained. See
FULL_INTEGRATION_REPORT.md for current results and exact migration preservation evidence.
