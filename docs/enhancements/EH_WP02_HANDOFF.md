# THEATER-NEW-EH02 / WP02 implementation handoff

16 December 2026. Frontend-only business management/configuration continuation from WP01
`10fb853032a197e20ff0dea6db8fb121e4bd95cc`, on `feat/theater-new-enhancements`.
Status: implemented and validated at bounded prototype depth. Original master-field reconciliation remains open.
No dependency installation, new dependency, backend or external integration.

## Scope, sources and decisions

Authorized: EH-15 refunds, EH-18 ads, EH-19 loyalty, EH-20 referrals, EH-21 structured
CMS, EH-22 multimedia hero and EH-23 configuration centre; preserve EH01 and39 original
admin routes. Read AGENTS, essential baseline, decision register and WP01 handoff.
Owner approved the detailed provisional refund/benefit defaults in this chat and
explicitly authorized the A–P field fallback if the enhancement master stays unavailable.
EH02_DECISIONS.md records those choices. Original D-EH01–11 and Advanced Settings §23
individual master fields were not supplied/found; no reconstructed approval or exact
master-field completeness. EH02_SETTINGS_REGISTER.md records implemented fields and
category-by-category reconciliation boundary. Earlier blocked WP02 prerequisite status
is historical, superseded by the owner-authorized essential baseline and this delivery.

## Delivered functionality / acceptance

- `/account/refunds`: own approved-paid invoice selection, eligibility/remaining amount,
  full/partial requested amount, mandatory reason/explanation, synthetic supporting-note
  selection/preview, state/history/responses, resubmission/cancellation and completed
  transactions. `/account/transactions` and notifications use the same completed journal.
- `/admin/operations/refunds`: searchable/status-filtered queue, invoice/payment link,
  policy snapshot, reasoned review/info request/approval/partial approval/rejection/
  internal note/processing/explicit completion/cancellation. All9 states supported.
  Approval reserves only; completion is idempotent, cap-checked, separately journalled.
  Cancellation releases reservations without posting. Invoices/paid amounts preserved.
  Finance/reports/transaction modules and dashboard show completed refund impact only.
- `/admin/operations/advertisements`: create/edit/duplicate/preview/schedule/publish/
  unpublish/archive/order;8 formats, placements, local CTA, audience/room/priority/session
  frequency; bounded original imagery and actual synthetic WebM. Eligible home/hero/room/
  dashboard/popup placements render, with explicitly simulated deduplicated metrics.
- `/admin/operations/loyalty` and configuration H/G: tiers/progression/discounts, point
  rate/expiry/eligibility, fixed/service/experience rewards/limits/validity, bonus campaigns
  and preferred/best single discount source. `/account/loyalty` and `/account/rewards`
  display membership/progress/points/benefits/redeem/history. Existing points/redemptions
  preserved; new approval awards floor whole points once and snapshot expiry. Stable
  redemption IDs/limits and accepted-reservation benefit use prevent duplicate benefits.
- `/admin/operations/referrals`: searchable profile/tree, expand/collapse, direct/indirect
  relationships/history, linkage and qualification status; minimum approved paid amount,
  depth/limits/validity/direct points/fixed/service benefit configuration. Registration
  links can attribute an inviter; customers can link a fictional code and view permitted
  relationships/rewards. No self/cycle/duplicate/invalid depth or recruitment-only reward.
  Indirect rewards locked off. Refund-affected rewards flagged, not clawed back.
- `/admin/operations/content`: required page/navigation/footer/announcement destinations,
  structured text/image/video/gallery/feature/banner/carousel/testimonial/FAQ/CTA blocks,
  order/visibility/draft/preview/publish/unpublish/schedule/history. Published snapshots
  only reach website; text safely escaped, media/local destinations validated. Original
  shells/content remain fallback; no executable source/HTML editor.
- `/admin/operations/hero`: seven modes with title/body, image/synthetic video/mobile
  media, ordered slides, overlay/opacity/alignment/CTA, timing/transitions/autoplay/loop/
  indicators/schedule/active state; preview and actual homepage renderer. Silent video is
  muted; reduced motion suppresses autoplay/rotation/motion and retains static/controls.
- `/admin/operations/configuration`: all16 A–P category navigation/search, canonical
  forms/operational links, validation/reasons/confirmation/save/discard/default draft,
  unsaved reload/link warning, preview/history/export/import/reset. Import validates then
  becomes an unsaved draft; locked guards cannot be disabled. B/F/C/G reuse EH01 records.
  Exact original master-field completeness remains UNVERIFIED; owner-approved fallback.

Full EH01–EH23 matrix and working I01–I20 integrations: EH_TRACEABILITY.md. These are
bounded simulations; original representative catalogues remain alongside the new studios.
No full production service, actual funds, real analytics or unrestricted settings engine.

## Canonical models and integrity

`src/domain/business-model.ts` provides typed/Zod settings, refund/journal, point/reward/
benefit/referral, structured content/ad/hero and published/draft contracts.
`business-rules.ts` migrates business version1 additively within existing schema2 and
centralizes eligibility, remaining refundable amount, FIFO points/obligations, exactly-once
booking awards/referrals, incremental refund reversal and publication selection.
The same existing localStorage key is retained; `:pre-business` stores a recovery copy
when migrating persisted WP01 state. Reset removes recovery copies and restores fixtures.
Old refund-reference contracts remain compatibility scaffolding; actual WP02 refunds have
one canonical business collection and one completed journal, never separate admin copies.

`src/mocks/business-handlers.ts` and `business-finance-handlers.ts` enforce roles/ownership,
state/reason/amount/reference validation, snapshots, audit, publication and settings saves.
Existing handlers project finance/customer360/transactions/notifications from those records.
New invoices snapshot issuer/footer; existing invoice records never rewritten. Stable
award/processed-booking IDs prevent retroactive awards when rules change. Completed
refunds reverse only new booking/bonus points cumulatively, preserve legacy points and
redemption history, and expose point shortfalls without cash charges or referral clawback.
Existing shared pricing selects one eligible discount/benefit and protects accepted quotes.

Six `src/features/business/` components, typed client and existing shared primitives
supply the screens; no overlapping UI framework. Ordered local media and tree/calendar
controls are native React/HTML. The original23,871-byte canvas-generated silent WebM has
no third-party footage/music or sensitive material. No server upload/provider integration.

## Executed validation

Linux; Node24.22.0/npm11.19.1, existing locked installation. Local dev5173 and compiled
preview4179 remain separate origins/storage. Browser QA uses external existing Playwright,
Chromium and axe tooling, not new runtime/dev dependencies.

| Command / check | Actual result |
| --- | --- |
| `npm run typecheck` | PASS |
| `npm test` | PASS —77 tests in4 files, including22 EH02 tests |
| `npm run build` | PASS —existing Zod annotation and main-chunk >500KB warnings remain |
| Original `tests/cn03_browser_e2e.cjs` | PASS —16 groups, including all39 original administration routes |
| WP01 `tests/eh01_browser_e2e.cjs` | PASS —13 groups,56 geometry checks,6 sampled axe scans with zero violations |
| EH02 `tests/eh02_browser_e2e.cjs` | PASS —10 groups,56 geometry checks,4 sampled axe scans with zero violations |
| Focused footer axe after correction | PASS —light/dark360px, zero violations |
| ESLint / dedicated component runner | NOT CONFIGURED, not claimed passed |

The22 new tests cover migration/history, explicit/idempotent refund completion, multiple
partial/full caps, active-request duplication, resubmission/rejection/notes/privacy,
policy snapshots/cancellation/eligibility, points/rate/expiry/idempotency, discount/source
selection, complimentary service and one-time fixed benefits, cumulative partial/full
reversal/debt/legacy protection, referral qualification/self/cycle/depth/duplicate guards,
registration, invoice presentation, publication/privacy/targeting/metrics, locked settings
and reset. Browser checks cover meaningful UI paths, not merely route availability.

Initial failures corrected and retained locally: reset seeded invoices after the loyalty
migration (lost fixture point projection), shared textarea/select accessible labels,
ad-click persistence timing, footer landmark and light-theme contrast. New referral
notifications link to own referral records rather than another customer's booking.
Completed refund rows are read-only in the expense module/API. Preferred-offer pricing
was corrected to use its own amount rather than a larger coupon value; focused tests
cover source selection. A known intermittent MSW ServiceWorker-update warning remains disclosed; no patch or
global error suppression. No fabricated test count, full WCAG certification or production
readiness claim. Sampled axe incomplete results require manual review where reported. Viewports were
1440×1000,768×1024,390×844 and360×800 in light/dark. Each enhancement suite checks
seven surfaces; the combined112 geometry and10 axe scans are targeted Chromium evidence.
The EH02 suite additionally verifies immutable refund rows and actual video time progression.
Its4 scans have no incomplete categories;4 WP01 scan categories remain for manual review
(aria-prohibited-attr in existing settings and color contrast of SVG/media content).

## Local screenshot / evidence paths

Ignored and retained locally under `docs/evidence/eh02/`, not staged into public Git:

- `browser-final/01-customer-refund-request.png`
- `browser-final/02-approved-refund-no-posting.png`
- `browser-final/03-finance-refund-journal.png`
- `browser-final/04-customer-refund-transaction.png`
- `browser-final/05-published-cms.png`
- `browser-final/06-hero-private-preview.png`
- `browser-final/07-published-muted-video-hero.png`
- `browser-final/08-room-advertisement.png`
- `browser-final/09-configuration-centre.png`
- `browser-final/10-loyalty-benefit.png`
- `browser-final/11-referral-hierarchy.png`
- `browser-final/view-configuration-light-360.png` and dark counterpart; refund mobile views
- Final results JSON/logs in browser-final, wp01-regression-final, original-regression-final;
  build/typecheck/tests logs, footer-focused JSON and retained initial-failure directories.

## Known limitations / unresolved items

Original enhancement master individual settings fields require reconciliation; fallback
is authorized, exact completeness is not. Production security/auth/privacy/transactional
locking/accounting/tax/refund entitlement/retention/hosting remain deferred. All data is
fictional, same-origin localStorage; one writer tab recommended. No actual financial,
identity, bank, Google, email/SMS, analytics or database service.

One local sample video plus bounded raster uploads, no arbitrary uploaded video/
transcoding/remote embeds. CMS changes managed sections with original shell fallbacks.
Publication timing is venue-date precision, not arbitrary per-second scheduling. Ad
metrics are simulated unique session/day events; frequency is browser-session display
control. Earned booking benefits consumed on accepted holds are not automatically restored
on unpaid expiry/cancellation. Only direct referral benefits; no indirect model/compliance
approval. Some production-oriented settings are labelled previews; exports include settings
and booking/NIC configuration only, not a whole-data backup. Histories/storage are bounded.
Accessibility evidence is targeted Chromium, not full screen-reader/cross-browser audit.

## Files, Git and next action

Changed groups: two new domain modules, two new mock-handler modules, typed client and
six business feature modules; existing domain/migration/database/handlers/pricing/PDF/
account/auth/public/admin/layout/config consumers; shared form labels and styles;22 new
unit/request cases and EH02 browser suite; operating instructions/README/stack/scope/
limitations and enhancement decisions/settings register/traceability/handoff. No package
or lockfile changes. Exact inventory is available from `git show --stat` on this commit.

Base/main remains `97df72b974dc9af6202bdb924f5e9c1f8bcbabab`; WP01 parent above.
Requested WP02 title: `feat: add refunds, marketing, loyalty, referrals, CMS and configuration centre`.
Resolve the exact implementation SHA from this handoff's latest Git history; final chat
reports it after commit. No push/merge/main change/external deployment or new delivery ZIP. The tracked work tree
was clean before WP02; this package preserves unrelated ignored local artifacts.
Recommended next task: authorized WP03 consolidated acceptance and package/reconciliation;
do not imply it was performed by WP02. Preserve prior CN/EH01 evidence as historical.
