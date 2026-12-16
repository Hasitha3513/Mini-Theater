# Final module inventory — A01–A39

All **39 original routes and screens are represented** with fictional data. CN-07 compiled
regression rendered all 39 populated routes; CN-06 separately exercised per-module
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
| A02 | Cinema Room Management | `/admin/rooms` | PARTIALLY IMPLEMENTED | Room name, capacity, rate and activation editor. No complete room/image/facility/hour/service-mapping CRUD. |
| A03 | Room Category Management | `/admin/room-categories` | REPRESENTATIVE INTERACTION | Category catalogue create/edit/status. Catalogue does not fully reconfigure room/category relationships. |
| A04 | Room Availability Management | `/admin/availability` | FULLY SIMULATED | Date/room agenda and maintenance block/unblock. Simple interval simulation; advanced scheduler rules absent. |
| A05 | Booking Management | `/admin/bookings` | FULLY SIMULATED | Shared booking list, details, quote and linked review. Customer-created bookings only; staff creation excluded by approved scope. |
| A06 | Booking Calendar Management | `/admin/booking-calendar` | PARTIALLY IMPLEMENTED | Date/room booking and maintenance agenda. No full day/week/month scheduling timeline. |
| A07 | Time Slot Management | `/admin/time-slots` | PARTIALLY IMPLEMENTED | Weekday/weekend template records and enabled state. Opening hours and duration/increment rules remain fixed demo policy. |
| A08 | Pricing Management | `/admin/pricing` | PARTIALLY IMPLEMENTED | Room hourly base-rate editing affects new quotes. No peak/holiday/season/effective-rule precedence engine. |
| A09 | Additional Fee Management | `/admin/fees` | PARTIALLY IMPLEMENTED | Canonical flat booking-fee edit. Other fee examples are not a full conditional/percentage rule engine. |
| A10 | Additional Charge Management | `/admin/charges` | REPRESENTATIVE INTERACTION | Charge catalogue create/edit/status. Illustrative charges do not apply to booking quotes. |
| A11 | Additional Service Management | `/admin/services` | PARTIALLY IMPLEMENTED | Service name, description, price and activation. No complete service CRUD/room eligibility mapping. |
| A12 | Customer Account Management | `/admin/customers` | PARTIALLY IMPLEMENTED | Customer inspection and activation/suspension. No full Customer 360 tabbed history/identity/communication editor. |
| A13 | Customer History Management | `/admin/customer-history` | PARTIALLY IMPLEMENTED | Read-only booking-derived customer history, search/status/sort/detail/CSV. Unsupported editor removed and API mutation denied. Advanced activity-type/date/customer chronology remains limited. |
| A14 | NIC Verification Management | `/admin/nic-verifications` | FULLY SIMULATED | Synthetic pending/failed/verified identity status and gate. Only unexpired HELD bookings may change; no real NIC documents or API. |
| A15 | Payment Management | `/admin/payments` | FULLY SIMULATED | Linked payments, amount, status, reference and booking review. Fictional proof/transfer records only. |
| A16 | Payment Verification Management | `/admin/payment-verification` | FULLY SIMULATED | Proof inspection, approve/reject/request-info/closure and history. No real bank reconciliation; correction retention is provisional demo policy. |
| A17 | Invoice Management | `/admin/invoices` | FULLY SIMULATED | Linked immutable invoice, view/PDF/print. Fictional zero-tax invoice; no legal/fiscal certification. |
| A18 | Transaction Management | `/admin/transactions` | PARTIALLY IMPLEMENTED | Approved invoice transactions plus other income/expenses. No real refund/reconciliation/accounting lifecycle. |
| A19 | Advertisement Management | `/admin/advertisements` | REPRESENTATIVE INTERACTION | Advertisement records, dates/status and public banner use. No real impressions, campaign delivery, video placement or popup engine. |
| A20 | Offer Management | `/admin/offers` | REPRESENTATIVE INTERACTION | Dated offer catalogue and public/account presentation. No complete targeting/room/customer eligibility engine. |
| A21 | Promotion Management | `/admin/promotions` | REPRESENTATIVE INTERACTION | Campaign catalogue create/edit/status. No campaign execution/performance attribution. |
| A22 | Discount Management | `/admin/discounts` | REPRESENTATIVE INTERACTION | Discount catalogue create/edit/status. Executable booking codes are A23; these catalogue rows do not price bookings. |
| A23 | Promotional Code Management | `/admin/promo-codes` | FULLY SIMULATED | Simple fixed/percent code, date/status checks and quote application. Complex eligibility, limits and fraud policies absent. |
| A24 | Customer Loyalty Management | `/admin/loyalty` | REPRESENTATIVE INTERACTION | Approved-spend points, balances and tier examples. Tier thresholds/earning rules fixed; no editable expiry/bonus engine. |
| A25 | Rewards Management | `/admin/rewards` | FULLY SIMULATED | Reward points/cost catalogue and simulated redemption/history. Illustrative reward fulfilment only. |
| A26 | Referral Programme Management | `/admin/referrals` | REPRESENTATIVE INTERACTION | Fictional referral codes/links and sample history. No actual attribution, qualifying events or payout. |
| A27 | Income Management | `/admin/income` | FULLY SIMULATED | Approved booking income plus editable other income. Single-browser illustrative ledger; not accounting. |
| A28 | Expense Management | `/admin/expenses` | PARTIALLY IMPLEMENTED | Fictional expense amount/category/status records. No full vendor/receipt/document workflow. |
| A29 | Financial Management | `/admin/finance` | PARTIALLY IMPLEMENTED | Income/expenses/net/pending, dates/room filters, charts and CSV. Not cashflow/refund/outstanding accounts or accounting. |
| A30 | Reports and Analytics | `/admin/reports` | PARTIALLY IMPLEMENTED | Booking status, booked-hour/room occupancy and revenue charts/CSV. No complete customer/marketing report picker or enterprise BI. |
| A31 | Notification Management | `/admin/notifications` | REPRESENTATIVE INTERACTION | Derived in-app events and administration catalogue. Not a full notification delivery/template/filtering platform. |
| A32 | Email Template Management | `/admin/email-templates` | REPRESENTATIVE INTERACTION | Editable fictional template rows and simulated outbox. No real sending or full variable-aware template/preview editor. |
| A33 | Website Content Management | `/admin/website-content` | REPRESENTATIVE INTERACTION | Content catalogue create/edit/status. Not a complete public-page publishing engine; no movie content. |
| A34 | Media Management | `/admin/media` | REPRESENTATIVE INTERACTION | Media metadata records and dialogs. No managed asset upload/replace/delete/gallery library. |
| A35 | Administrative User Management | `/admin/users` | REPRESENTATIVE INTERACTION | Administration user catalogue/status edits. Execution remains fixed demo personas, not actual user provisioning. |
| A36 | Role and Permission Management | `/admin/roles` | REPRESENTATIVE INTERACTION | Role catalogue and fixed enforced mock persona guards. Catalogue edits do not alter permissions; no configurable matrix engine. |
| A37 | System Settings | `/admin/settings` | REPRESENTATIVE INTERACTION | Settings catalogue, actual theme and demo reset controls. Catalogue values do not reconfigure all active business policies. |
| A38 | Audit Log Management | `/admin/audit-logs` | FULLY SIMULATED | Derived read-only actor/action/reference/time audit events. Local resettable demo audit, not immutable production security logging. |
| A39 | Help and Support Management | `/admin/support` | PARTIALLY IMPLEMENTED | Public/customer enquiries linked to admin records and status editing. No threaded replies, actual delivery or full FAQ publishing workflow. |

## Shared relationships

Customer reservations and admin booking/payment/review/invoice/transaction/dashboard
views derive from the same browser mock repository. Approval updates linked invoice,
notification, transaction, points and revenue once. Histories are not independent copies.
Customer/reviewer/super-admin guards are fixed mock permissions, not configurable RBAC.
All service, staff and finance examples use fictional data; no actual banking information.
