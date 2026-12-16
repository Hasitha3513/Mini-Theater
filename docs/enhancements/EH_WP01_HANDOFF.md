# THEATER-NEW-EH01 / WP01 implementation handoff

16 December 2026. Frontend-only rapid operational and booking package on
`feat/theater-new-enhancements`. No new dependency, backend or external service.
This handoff supersedes the initial blocked interim status; that earlier search did not
locate EH00 or original D-EH definitions. The owner subsequently authorized an essential
baseline and explicitly selected Q1–Q3 provisional demo choices. Those records remain
in EH_ESSENTIAL_BASELINE.md and EH_DECISIONS.md; no historical approval is fabricated.

## Authorized scope and delivered screens

EH-01–14, EH-16–17 and EH-23 shared foundation. Detailed coverage/limits for all 23
requirements and working I01–I20 integrations: EH_TRACEABILITY.md. The implementation
retains the original public/customer applications and all 39 admin module routes.

Admin Operations footer link opens `/admin/operations/rooms`. Additional areas:
`layouts`, `inventory`, `customers`, `bookings`, `schedules`, `closures`, `commercial`,
`services`, `conditions`, `settings` under `/admin/operations/`. Relevant original modules
link into this workspace; it is not a duplicated replacement administration app.
Original calendar includes Day/Week/Month/Timeline/Rooms views. Customer profile/security,
room galleries/published SVG viewer and booking/checkout/calendar use the same records.
Operations require the existing super-admin persona. Reviewer remains restricted.

## Shared implementation and financial integrity

- `src/domain/enhancement-model.ts`: typed configuration/profile/media/layout/assets/
  schedule/closure/commercial/condition/refund-reference contracts and Zod validation.
- `enhancement-migration.ts`: additive schema 1→2 within the existing canonical
  `theater-new:demo-data:v1` browser repository; one `:pre-enhancements` recovery snapshot.
  Existing bookings/invoices/deadlines survive migration; malformed state is rejected.
- `enhancement-rules.ts`, `layout.ts`, existing `rules.ts`: one availability/pricing/
  conditions engine, bounded geometry, snapshot-based hold and identity policy. Shared
  evaluator also previews new schedule/closure/buffer impact with own booking excluded.
- `src/mocks/enhancement-handlers.ts`, existing handlers/db: validated commands,
  ownership/role/reason guards, draft privacy, protected references, audit and persistence.
  Public DTOs omit drafts/internal notes/private inventory purchase information.
- `src/features/enhancements/`: shared forms/collections, profiles, room studio/media,
  genuine SVG editor/viewer, inventory, calendar and operations/settings screens.
- Existing booking/account/public/admin/invoice/PDF/layout/API/styles integrate these
  records; no separate booking store, dependency, remote API or UI framework introduced.

Config applies to new reservations; accepted quotes, identity policies, deadlines and
invoices remain snapshots. Unpaid unsubmitted rescheduling requires the same quote and
original expiry. Cancellation preserves approved financial records; completion requires
session end. Post-confirmation adjustments are proposals only. Refund references are
contracts, not transactions or an implemented refund lifecycle.

## Validation — actual execution

Linux, Node 24.22.0 / npm 11.19.1. Existing installation/lockfile retained.
Compiled preview tested at `http://127.0.0.1:4179`; dev URL is port 5173 (separate storage).

| Check | Result |
| --- | --- |
| `npm run typecheck` | PASS |
| `npm test` | PASS — 55 tests in 3 files, including 18 enhancement tests |
| `npm run build` | PASS — existing Zod annotation and >500KB chunk warnings remain |
| `node tests/cn03_browser_e2e.cjs` with external Playwright | PASS — 16 original scenario groups, including all 39 admin routes |
| `node tests/eh01_browser_e2e.cjs` with external Playwright/axe | PASS — 13 connected groups, 56 geometry checks, 6 sampled axe scans with zero violations |
| ESLint / dedicated component suite | NOT CONFIGURED — not claimed as passed |

Enhancement geometry: 1440×1000, 768×1024, 390×844, 360×800, both themes, seven surfaces:
profile, room studio, layout editor, calendar, reservation/identity settings, published
room and booking. Six axe scans sample 360px room studio/settings/public room in both
themes. Four scans retain one axe incomplete category requiring human review. This
is targeted Chromium evidence, not full WCAG/cross-browser certification.

The original browser suite verifies successful booking/payment approval/PDF, expired and
conflicting reservations, failed NIC, rejection/resubmission, notifications/transactions,
roles/reset and all39 module screens. Enhancement scenarios verify publication/privacy,
real SVG coordinate/size changes, inventory references, overnight availability/closures,
evening offers, manual identity, configured hold, conditions and eligible reschedule.
Domain tests additionally verify migration/recovery, monetary rounding/precedence,
mandatory/optional services, buffer-impact warnings, completion and invoice preservation.

Initial failures retained locally: evening offers were missing from date markers; resize
handles were covered by duplicated SVG objects; mobile admin header overflowed. Corrected
and retested. A selector targeting hidden past calendar cells was corrected in the test.
One known nonfatal MSW ServiceWorker update warning recurred in the original regression;
no global error suppression or dependency patch is shipped. Negative request responses
are expected in refusal/permission scenarios, not successful operations.

## Local screenshots and evidence

Under ignored `docs/evidence/eh01/` (preserved locally, not included in public Git):

- `browser-final/01-profile-complete.png`
- `browser-final/02-reservation-config.png`
- `browser-final/03-layout-editor-published.png`
- `browser-final/04-customer-layout-viewer.png`
- `browser-final/05-smart-admin-calendar.png`
- `browser-final/view-admin-operations-rooms-light-360.png` and dark counterpart
- `browser-final/results.json`, `regression/browser-results.json`, regression screenshots
  and sample invoice; `tests.log`, `typecheck.log`, `build.log`, browser run logs.
- Earlier failed-run evidence remains in initial-browser/resize-failure/mobile-overflow
  folders; old failure.png is historical, not the final verdict. Use final results.json.

## Limits and next package

Synthetic storyboard only for video; small consent-gated raster image samples; single
origin localStorage, one writer tab recommended, no transactional multi-device locking.
Config/history/storage/media/object counts are bounded for a prototype. Categories are
labels; no separate taxonomy administration. Active-config pricing preview follows saved
rules. Automatic-offer reserved-use counts include accepted holds and are not restored
on cancellation/expiry. No extension action by owner-approved default. Custom shape
colors and full assistive-technology behavior need manual review beyond sampled scans.

WP02 remains: EH-15 refunds, EH-18 advertisements, EH-19 loyalty, EH-20 referrals,
EH-21 CMS, EH-22 configurable hero and full EH-23 A–P settings centre. Existing
representative catalogues/rewards/referrals remain functional; do not call them the
new engines. Extend the same enhancement contracts/evaluators/canonical repository;
no duplicate stores. Refund approval must never equal completion or change invoices.
Original historical D-EH definitions remain pending client documentation.

## Git / changed files

Base/main unchanged: `97df72b974dc9af6202bdb924f5e9c1f8bcbabab`.
Implementation commit title: `feat: enhance room management, booking rules, calendar and 2D designer`.
Resolve exact implementation SHA with `git log -1 --format=%H -- docs/enhancements/EH_WP01_HANDOFF.md`.
No push/merge/deploy; remote synchronization remains WP03. Local ignored artifacts retained.

Changed groups: domain model/rules plus four new domain modules; mock database/handlers
plus enhancement commands; app routes/layout/shared components; account/admin/booking/
checkout/public/invoice/PDF/API/styles; nine enhancement feature files and typed client;
new enhancement unit/browser suites; existing regression selectors/status reason test;
AGENTS/README/TECH_STACK/PROTOTYPE_SCOPE/KNOWN_LIMITATIONS and five enhancement docs.
Use `git show --stat` on the implementation commit for the exact file inventory.
