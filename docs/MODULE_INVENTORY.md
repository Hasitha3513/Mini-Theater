# Current module inventory — A01–A39 plus enhancement studios

All **39 original routes and screens are represented** with fictional data. EH03 retains the same original39 routes; fresh regression evidence is recorded in
enhancements/EH03_FINAL_REPORT.md. Historical CN-07 compiled regression rendered all39 populated routes; CN-06 separately exercised per-module
search/detail/sort/CSV and designated save/create actions. CN-07 closed the A13 editor
defect with a read-only detail/UI/API regression. This is not a claim of 39 complete
production modules or every action/field permutation tested.

FULLY SIMULATED means the described local demo behavior; REPRESENTATIVE INTERACTION means
catalogue/example actions with explicit limits; PARTIALLY IMPLEMENTED means important
parts of broader master scope remain absent. All entries below have available screens.
See ACCEPTANCE_REPORT.md for fresh results and KNOWN_LIMITATIONS.md for boundaries.

| ID | Module | Route | Classification | Behavior and limitation |
| --- | --- | --- | --- | --- |
| A01 | Administrative Dashboard | `/admin/dashboard` | FULLY SIMULATED | Shared booking/payment KPIs, charts, recent records and review drilldown. Fixed operational overview; not an enterprise BI dashboard. |
| A02 | Cinema Room Management | `/admin/rooms` | FULLY SIMULATED | Existing room editor plus `/admin/operations/rooms`: draft/create/edit/duplicate/archive/publish, metadata, galleries and layout/service links. Synthetic local media only. |
| A03 | Room Category Management | `/admin/room-categories` | REPRESENTATIVE INTERACTION | Category catalogue create/edit/status. Catalogue does not fully reconfigure room/category relationships. |
| A04 | Room Availability Management | `/admin/availability` | FULLY SIMULATED | Canonical availability, maintenance blocks, configurable operating schedules/closures and preserved-booking impact warnings. |
| A05 | Booking Management | `/admin/bookings` | FULLY SIMULATED | Canonical customer-created bookings, review and `/admin/operations/bookings` notes/history/eligible unpaid reschedule/cancel/complete. No staff creation; adjustments are proposals only. |
| A06 | Booking Calendar Management | `/admin/booking-calendar` | FULLY SIMULATED | Historical Day/Week/Month/Timeline/Rooms calendars, closures and shared allocations. No external scheduling service. |
| A07 | Time Slot Management | `/admin/time-slots` | FULLY SIMULATED | Legacy templates plus canonical duration/increment/hold settings; typed schedules and availability use same configuration. No arbitrary executable rules. |
| A08 | Pricing Management | `/admin/pricing` | FULLY SIMULATED | Room rates plus scoped priority/hourly/fixed/effective price rules and saved-config quote preview. Accepted amounts remain snapshots. |
| A09 | Additional Fee Management | `/admin/fees` | FULLY SIMULATED | Original fee plus conditional mandatory/optional fixed/percentage lines in shared quote/invoice. |
| A10 | Additional Charge Management | `/admin/charges` | FULLY SIMULATED | Conditional duration/guest/equipment charge rules; protected post-confirmation proposals do not post money. |
| A11 | Additional Service Management | `/admin/services` | FULLY SIMULATED | Shared services/categories/photos/prices/room applicability/quantities/mandatory/basis with quote/invoice integration. |
| A12 | Customer Account Management | `/admin/customers` | FULLY SIMULATED | Customer profile/360/restriction reasons/history, canonical bookings/payments/identity/loyalty/refund links; synthetic data only. |
| A13 | Customer History Management | `/admin/customer-history` | PARTIALLY IMPLEMENTED | Read-only booking-derived customer history, search/status/sort/detail/CSV. Unsupported editor removed and API mutation denied. Advanced activity-type/date/customer chronology remains limited. |
| A14 | NIC Verification Management | `/admin/nic-verifications` | FULLY SIMULATED | Configured synthetic identity/evidence/manual review/validity and mandatory payment gate; no real documents or provider. |
| A15 | Payment Management | `/admin/payments` | FULLY SIMULATED | Linked payments, amount, status, reference and booking review. Fictional proof/transfer records only. |
| A16 | Payment Verification Management | `/admin/payment-verification` | FULLY SIMULATED | Proof inspection, approve/reject/request-info/closure and history. No real bank reconciliation; correction retention is provisional demo policy. |
| A17 | Invoice Management | `/admin/invoices` | FULLY SIMULATED | Linked immutable invoice, view/PDF/print. Fictional zero-tax invoice; no legal/fiscal certification. |
| A18 | Transaction Management | `/admin/transactions` | PARTIALLY IMPLEMENTED | Approved invoice transactions, other income/expenses and separate completed refund transactions. Simulated lifecycle only; no real reconciliation/accounting. |
| A19 | Advertisement Management | `/admin/advertisements` | FULLY SIMULATED | Legacy examples retained; `/admin/operations/advertisements` manages scheduled published placements, targeting/frequency/CTA and simulated metrics. No actual analytics. |
| A20 | Offer Management | `/admin/offers` | FULLY SIMULATED | Published scoped offers reach homepage/rooms/offers/calendar/date/time-slot markers and shared pricing. Eligibility checked per selection. |
| A21 | Promotion Management | `/admin/promotions` | REPRESENTATIVE INTERACTION | Campaign catalogue create/edit/status. No campaign execution/performance attribution. |
| A22 | Discount Management | `/admin/discounts` | FULLY SIMULATED | Shared nonstacked single-source discount selection across eligible offers/code/member benefits. Legacy examples remain explicitly representative. |
| A23 | Promotional Code Management | `/admin/promo-codes` | FULLY SIMULATED | Simple fixed/percent code, date/status checks and quote application. Complex eligibility, limits and fraud policies absent. |
| A24 | Customer Loyalty Management | `/admin/loyalty` | FULLY SIMULATED | Canonical configurable tier/earning/expiry/bonus/eligibility settings and stable event ledger; historical awards preserved. |
| A25 | Rewards Management | `/admin/rewards` | FULLY SIMULATED | Canonical experience/fixed/service rewards, limits/validity and idempotent redemption/usage. No actual payouts. |
| A26 | Referral Programme Management | `/admin/referrals` | FULLY SIMULATED | Hierarchy/search/visibility/history and direct approved-booking qualification/rewards. Indirect rewards disabled; no automatic clawback. |
| A27 | Income Management | `/admin/income` | FULLY SIMULATED | Approved booking income plus editable other income. Single-browser illustrative ledger; not accounting. |
| A28 | Expense Management | `/admin/expenses` | FULLY SIMULATED | Fictional expense entry plus read-only completed refund journal projection. Refund transactions cannot be edited as expense rows. |
| A29 | Financial Management | `/admin/finance` | FULLY SIMULATED | Canonical gross approved income, other income, expenses and separate completed refunds/net reporting. No tax/accounting certification. |
| A30 | Reports and Analytics | `/admin/reports` | PARTIALLY IMPLEMENTED | Booking status, booked-hour/room occupancy and revenue charts/CSV. No complete customer/marketing report picker or enterprise BI. |
| A31 | Notification Management | `/admin/notifications` | REPRESENTATIVE INTERACTION | Derived in-app events and administration catalogue. Not a full notification delivery/template/filtering platform. |
| A32 | Email Template Management | `/admin/email-templates` | REPRESENTATIVE INTERACTION | Editable fictional template rows and simulated outbox. No real sending or full variable-aware template/preview editor. |
| A33 | Website Content Management | `/admin/website-content` | FULLY SIMULATED | Structured safe page/navigation/footer content studio with draft/preview/order/visibility/scheduled publication/history. Original shells remain fallback. |
| A34 | Media Management | `/admin/media` | FULLY SIMULATED | Canonical hero/media studio with7 modes, ordered local image/synthetic-video slides, timing/CTA/overlay/motion and published homepage rendering. No arbitrary video upload. |
| A35 | Administrative User Management | `/admin/users` | REPRESENTATIVE INTERACTION | Administration user catalogue/status edits. Execution remains fixed demo personas, not actual user provisioning. |
| A36 | Role and Permission Management | `/admin/roles` | REPRESENTATIVE INTERACTION | Role catalogue and fixed enforced mock persona guards. Catalogue edits do not alter permissions; no configurable matrix engine. |
| A37 | System Settings | `/admin/settings` | PARTIALLY IMPLEMENTED | All16 A–P categories with canonical forms/links, validation/history/import/export/reset. Owner-authorized fallback; exact missing enhancement-master fields remain unverified. |
| A38 | Audit Log Management | `/admin/audit-logs` | FULLY SIMULATED | Derived read-only actor/action/reference/time audit events. Local resettable demo audit, not immutable production security logging. |
| A39 | Help and Support Management | `/admin/support` | PARTIALLY IMPLEMENTED | Public/customer enquiries linked to admin records and status editing. No threaded replies, actual delivery or full FAQ publishing workflow. |

## Shared relationships

Customer reservations and admin booking/payment/review/invoice/transaction/dashboard
views derive from the same browser mock repository. Approval updates linked invoice,
notification, transaction, points and revenue once. Histories are not independent copies.
Customer/reviewer/super-admin guards are fixed mock permissions, not configurable RBAC.
All service, staff and finance examples use fictional data; no actual banking information.

## Enhancement submodules and navigation

The39 original top-level modules remain. These shared submodules extend them, not a
second set of independent applications or a fabricated40th original module:

| Navigation group | `/admin/operations/` suffixes |
| --- | --- |
| Rooms & resources | rooms, layouts, inventory, services |
| Bookings & customers | customers, bookings, schedules, closures, conditions |
| Finance & growth | commercial, refunds, referrals |
| Publishing & settings | advertisements, content, hero, configuration |

The old `/settings` and `/loyalty` operation suffixes remain compatible shortcuts to
canonical forms, but duplicate navigation items are removed. Customer additions:
`/account/refunds`, enhanced `/account/loyalty`, `/account/rewards`, `/account/referrals`,
`/account/profile` and existing transactions/notifications. Rooms expose published media/
SVG, offer dates/slots and configured booking flow. Settings A–P are categories within
one centre; see enhancements/EH02_SETTINGS_REGISTER.md for exact implemented fields.


Full integration revalidation: all39 routes above rendered populated screens both on fresh
fixtures and an isolated copy of the actual migrated browser repository. Classification
boundaries remain unchanged. Current evidence: enhancements/FULL_INTEGRATION_REPORT.md.


BF-001 updates: A14 `/admin/nic-verifications` now owns account-level identity review,
controlled sample previews/comparisons,14 statuses and structured rules. A24 `/admin/loyalty`
is the consolidated Customer Loyalty & Rewards hierarchy; A25 `/admin/rewards` is its
separate catalogue responsibility. All39 original top-level routes remain. Current member
reports/history are derived views, not invented historical tier transitions.
