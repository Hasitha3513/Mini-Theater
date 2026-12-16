# EH03 screen, navigation and mock architecture inventory

16 December2026. Preserve existing one-SPA architecture and approved dependencies.

## Screens/routes

| Surface | Routes / meaningful content |
| --- | --- |
| Public | `/`, `/rooms`, `/rooms/:id`, `/rooms/:id/availability`, `/offers`, `/loyalty`, `/referrals`, `/about`, `/contact`, `/faq`, `/help`, `/terms`, `/privacy` and existing policy routes. Published CMS/hero/ad snapshots and room galleries/SVG are consumed by these screens |
| Authentication | `/login`, `/register`, `/verify-email`, `/forgot-password`, `/reset-password`, `/admin/login`; all fictional simulation |
| Booking | `/book/:roomId/time`, `/services`, `/summary` under same prefix; `/checkout/:bookingId` with identity/payment/slip steps; `/booking/:bookingId/status` and existing invoice routes |
| Customer | `/account`, `/bookings`, `/payments`, `/transactions`, `/invoices`, `/identity`, `/notifications`, `/profile`, `/security`, `/preferences`, `/support`, `/loyalty`, `/rewards`, `/referrals`, `/offers`, `/refunds` under account prefix; own records/benefits and synthetic forms |
| Original admin |39 routes in MODULE_INVENTORY.md / domain registry. Same role guards, shared records and original representative interactions |
| Enhancement studios |16 grouped suffixes under `/admin/operations/`, listed in MODULE_INVENTORY.md. Refund queue, rooms/media, actual SVG editor, inventory, customer360, booking operations, schedules, closures, commercial rules, services, conditions, referrals, ads, CMS, hero and configuration |
| Settings |16 A–P categories inside configuration. B/F reuse EH01 forms; C/G link canonical operating/commercial editors. Legacy settings/loyalty operation routes remain reachable without duplicate navigation |

Navigation owns layout only. Feature components consume typed clients/shared primitives;
there are no separate parallel page implementations. Existing booking and portal routes
remain unchanged. Native grouped details/summary navigation is keyboard-operable.

## Canonical data / relationships

`Database` schema2 retains rooms, services, customers, bookings, blocks, records and audit.
`EnhancementState` retains typed hold/identity configuration/history, schedules, closures,
commercial/condition rules, assets and layout draft/published variants. Its versioned
`business` extension owns settings/history, refund requests/completed journal, point/reward/
benefit/referral events, content/ad/hero publication snapshots, simulated metrics and
notifications. The old empty refund-reference contract is compatibility scaffolding,
not a second operative refund source.

- A booking owns accepted quote/start/end/deadline/identity-policy snapshots. Payment
  approval generates its immutable invoice and stable loyalty/referral events once.
- Refund request references that paid booking; snapshots policy and paid amount. Explicit
  completion produces one separate journal transaction; invoice/paid facts never rewritten.
- Point events preserve historical awards/redemptions. New awards, FIFO expiry, incremental
  refund reversals and visible shortfall obligations derive one customer balance.
- Layout draft/published objects reference canonical asset IDs; transfer/quantity guards
  preserve references. Viewer is informational, never individual-seat booking.
- Publication records separate draft data/schedule/order from published snapshots; only
  eligible published versions reach customer renderers. Safe local media and destinations.
- Existing localStorage key and additive migration/recovery remain. Same-origin/one-writer
  demo limit; no distributed locking or production security claim.

## Mock API / rule boundaries

Existing `/api/demo` auth/context/rooms/availability/quotes/hold/identity/slip/review/invoice/
finance/account/dashboard/module routes remain MSW-only. Enhancement routes:
`/enhancements/public`, `/calendar`, `/workspace`, `/customer/:id`, `/profile`, `/security`,
`/identity/:id`, `/command`. Business routes: `/business/public`, `/workspace`, `/account`,
`/publication`, `/metrics`, `/settings`, `/refund-eligibility/:id`, `/refunds`, `/refunds/:id`,
`/redeem`, `/referrals`. These are simulated request contracts, not production APIs.

Domain evaluators own availability/overnight/closures/both-reservation buffers, scoped
pricing/discounts/fees/charges/services and conditions. Slot/date offer annotations use
the same eligibility/base value/persona as pricing. Zod commands enforce role, owner,
state, reason, amount, media and reference guards against latest repository state.
Query invalidation/storage sync refresh projections, not independent record copies.

Configuration rules and pending original-field reconciliation: EH02_SETTINGS_REGISTER.md,
EH_DECISIONS.md, EH02_DECISIONS.md. Fixed currency/timezone, synthetic identity gate,
financial limits/idempotency, reviewer restrictions and disabled indirect rewards cannot
be bypassed through configuration/import. No new framework/dependency or external service.
