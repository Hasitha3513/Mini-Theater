# EH02 configuration field register — Section23 reconciliation

16 December 2026. The owner authorized the temporary implementation fallback when the
original **Master Enhancement Requirements §23, Advanced System Settings and Configuration
Centre**, remains unavailable. No exact individual master-field completeness is claimed.
The preserved original prototype master is different: its §23 covers light/dark themes.
The supplied WP02 briefs list A–P categories but delegate their individual field lists
to the missing enhancement master. Original D-EH01–D-EH11 definitions are also unavailable.

The exact missing individual names/counts cannot honestly be enumerated without that
source. Reconciliation remains pending for **each A–P category**, including any additional
fields, validation, defaults, dependencies, permissions and integration requirements
beyond the implemented inventory below. This is an explicit documentation limitation,
not a claim those unspecified fields are unnecessary or production-approved.

| Group | Implemented canonical fields / controls | Actual behavior / boundary |
| --- | --- | --- |
| A General Business | Business name, tagline, fictional contact/address, locked LKR/Asia-Colombo | Public footer/contact display; new invoice issuer snapshot. Brand logo remains Theater New |
| B Booking | Existing hold min/max/default, equal payment deadline, warning, duration min/max, advance days, increments, policy acceptance | Reuses EH01 configuration/forms/evaluator; old deadlines protected; extensions remain disabled |
| C Operating Hours | Business/room/day/date intervals, multiple periods, overnight, buffer, closures/maintenance/cleaning/holiday/event | Links to same operational records and impact warnings, not duplicate settings |
| D Payment | DEMO-prefixed bank label, fictional instructions; locked simulated-only,5MB slip cap | Actual mock bank instruction screen; verification and review cannot be disabled |
| E Refund | Enabled, request window, max percentage, full/partial, eligible booking statuses, non-refundable rooms; mandatory reason locked | New requests snapshot policy. Explicit completion only, capped and idempotent; no automatic cancellation refund |
| F NIC Verification | Existing required fields/documents/optional evidence, validity, manual review | Same EH01 configuration and payment gate; synthetic values only |
| G Pricing and Discount | Shared commercial engine; best/preferred single discount-source selection; stacking disabled | Same price/offer/fee/charge rules, preview and immutable accepted totals; no incompatible combinations |
| H Loyalty Programme | Active, eligible spend/point, future expiry, verified eligibility, tiers/thresholds/percentage/benefit description, reward cost/type/fixed value/service/validity/limit/activation, bonus campaigns | Stable booking ledger; fixed/complimentary earned benefit grants; FIFO point consumption/expiry and explicit reversal obligation |
| I Referral Programme | Active, depth, direct reward type/points/fixed value/service, minimum paid amount, maximum qualifications, validity, synthetic-name visibility | Approved-booking qualification only; anti-self/cycle/duplicate/depth guards. Indirect rewards integrity-locked off |
| J Website and CMS | Published renderer enabled, announcements, footer; structured CMS/ad/hero studio links | Same publication state, scheduled published snapshots only; text/blocks, not executable editing |
| K Appearance and Theme | Theme preview preference, Gold/Teal accent, enforced reduced motion | Theme preview applies browser preference, accent/reduced motion apply shared renderer. No cross-device theme service |
| L Notification | Required in-app locked; marketing/SMS preview flags; simulated email outbox flag | In-app refund/review events; local outbox/prose previews only, never sending |
| M Invoice | Presentation footer; locked INV prefix/zero-tax demo | New invoices snapshot issuer/footer; existing invoice data/PDF not rewritten |
| N Inventory | Public condition labels, low stock warnings, default unit | Same room inventory/editor; no procurement or warehouse backend |
| O User and Security | Fictional session label; simulated-only and reviewer restrictions locked | Configuration preview only for label, existing persona/permission enforcement remains authoritative; no actual auth/security service |
| P Data Management and Audit | Import size10–500KB, reset visibility; audit locked on; export/import/preview/save/discard/default draft/history | Export settings + booking/NIC configuration, not a complete data backup; import validates then loads unsaved draft; reset explicitly restores fictional fixtures |

Common controls: grouped/searchable navigation, typed validation, reasoned save with
confirmation, discard/default draft, configuration preview/history and unsaved reload/
link-navigation warnings. B/F/C/G reuse existing operational records. Data import cannot
rewrite financial journals, customers, invoices, point history or media publications.
Persisted history is bounded; imports reject disabled essential literal integrity flags.
No remote integration or deployment. No new dependency introduced.
