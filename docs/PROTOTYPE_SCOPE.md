# Prototype scope

CN-07 final delivery. Existing frontend preserved; no new major features. All behavior is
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
