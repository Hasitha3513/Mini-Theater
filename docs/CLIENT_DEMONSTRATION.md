# Theater New — client demonstration runbook
**Interactive frontend demonstration only.** Every identity, price, room, company, bank reference, customer and transaction is fictional. No funds transfer, real registration, legal invoice, messages, real security or integrations. Do not enter actual personal/banking information.

## Before the presentation (2 minutes)
CN-03 controls: **Demo tools** now switches fictional roles, previews notifications,
and expires the selected unsubmitted hold instantly without advancing other records.
Switching from a booking review to customer restores that booking's owner. Role
changes reload the local page; this is simulated access, not authentication. The
menu has Close/Escape support. Keep the existing +31-minute clock and explicit reset
for broader scenarios. If a price changes during review, read the refreshed quote
and select Reserve again; no hold is created at an unacknowledged changed price.
See [CN-03 validation](CN03_FUNCTIONAL_INTEGRATION.md) for results and limitations.

1. Node.js 22.12+ / npm, Chromium or a current desktop browser with Service Worker enabled. From extracted project: `npm ci`, then `npm run dev`; alternatively run `npm run preview` to serve the included compiled static build. Open the Vite localhost URL displayed. A file:// URL is not supported. Keep one browser tab/origin; if presentation is interrupted, reload same origin.
2. Administration login: `/admin/login`. Click **Enter as super administrator**. Demo tools → **Reset fictional data** → confirm. Reset deletes *only this origin's demonstration data* and restores clock and fixtures. Start fresh for each rehearsal. Reuse the same browser origin across customer and admin personas. No real password.
3. Confirm six rooms, seed pending booking (TN-DEMO-PENDING), confirmed Asha (TN-DEMO-CONFIRMED), second confirmed, active hold (TN-DEMO-HELD), expired (TN-DEMO-EXPIRED), rejected (TN-DEMO-REJECTED), plus sample maintenance and finance. Seed date relative to the current venue date; timer is created at reset.
4. Header theme button cycles system → light → dark → system. Demo tools' +31-minute clock advances **only this local demo**; do not use during a happy-path hold unless deliberately demonstrating expiry. Actual holds are 30 minutes.

## Personas
| Role | Entry |
|---|---|
| Asha Demo customer | /login — asha@example.test / demo1234; simulated Google also signs in Asha |
| Nimal Demo customer | nimal@example.test / demo1234 — owns seeded pending proof |
| Maya Demo customer | maya@example.test / demo1234 — owns seeded second confirmed booking |
| New demo customer | /register — choose a fictional name and unused @example.test address, shared password demo1234, accept demo terms, simulate email verification |
| Super administrator | /admin/login → Enter as super administrator; full 39-module menu |
| Payment reviewer | /admin/login → Enter as payment reviewer; dashboard, bookings, payments, payment verification only; direct non-permitted route denied |

## Scenario 01 — customer booking (4 minutes)
1. Home → Explore rooms → Aurora Suite → Check availability. Sign in Asha or new fictional account.
2. Select tomorrow, 10:00, two hours, 1–2 guests. (Seeded 12:00–14:00 Aurora is reserved; tomorrow 10:00 remains free after reset.)
3. Add one Cinema snack platter. Review, enter WELCOME10. Expect sample total LKR 6,900: 6,000 base + 1,200 snack + 300 fee − 600 discount + zero demo tax. This is a demonstration, not approved actual pricing.
4. Reserve & continue. See countdown. Reload to demonstrate persistence. Copy or note generated TN reference.
5. Simulate identity Pending then Verified; no real NIC. View fictional bank instructions with **NOT A REAL ACCOUNT**. Continue to slip → Use included fictional sample slip. Correct reference and amount; submit. Customer sees pending verification and the room stays reserved. Never pay or upload real records.

## Scenario 02 — administrative approval (4 minutes)
1. /admin/login → super administrator; dashboard shows new pending proof. Open review queue, search reference, inspect booking/payment/customer, NIC, proof metadata, quote.
2. Approve payment → confirm. Confirm status, generated invoice and unique confirmation/payment/transaction references. No second approval action. Finance: inspect approved booking income, pending amount, expenses, charts and filters; export demo CSV.
3. Return /login → same fictional customer. My bookings → new confirmed booking. View invoice, download PDF or Print. Visit Payment history, Transactions, Notifications and Loyalty; compare references, amounts and status.

## Scenario 03 — failure and correction (4 minutes)
1. As customer create separate hold on Midnight Duo tomorrow. Open Demo tools → Advance demo clock +31 min. Show expiry and reselect released interval. The original submitted/approved booking remains protected. Start another hold to show overlapping starts blocked.
2. Use seed TN-DEMO-REJECTED (Asha, later date) or submit another new slip. Reviewer chooses Reject with a fictional reason (empty reason disabled). Sign in customer → status → Submit revised slip; sample → submit. Reviewer approves. Alternatively reviewer requests additional information then explicitly closes correction; record becomes cancelled and room interval releases.
3. Explain correction retention is **DEMO ONLY**; no production retry deadline, refund or cancellation policy has been decided. Reset to restore starting fixtures after this branch.

## Scenario 04 — business operations (5 minutes)
1. Super admin: use grouped navigation/search, inspect all 39 modules, check populated records. A02 room rate edit affects subsequent quote; A04 maintenance block and unblock; calendar/slots reflect changes.
2. A19 Advertisement Management → New fictional record, category Homepage banner, active; Home reflects active ad. Edit inactive and check visibility. A20 offers, A23 promo codes; try disabled code validation.
3. A24 points and tier examples, A25 rewards (sample values); create small 20-point active reward to demonstrate redemption using Asha's approved-spend points; A26 referrals show sample code and invite history. No actual benefits or attribution.
4. A27 approved-income and other income, A28 create fictional expense; A29 finance, A30 reports, filters and CSV. A31 notifications/A32 simulated outbox, website content/media, admin/role/settings records, audit and support. Use Contact public form to add fictional enquiry; inspect A39. All module actions use shared mock records; external delivery and publishing are not implemented.
5. Show dark theme and mobile/tablet layout. Return to dashboard and reset if a second walkthrough is needed.

## Talking points for the client
- This is the approved P0/P1 interactive prototype, not production. It demonstrates decisions safely and leaves the production validation register open.
- Agree actual venue data, price and duration policy, identity requirements, payment/review rules, tax/invoice requirements, loyalty/referral programme, access/security and branding separately. No staff-assisted booking or movie content management is included.
- Show module acceptance and final traceability report for details about representative-only modules/partial secondary interactions. Avoid characterizing mock permissions or browser storage as secure or database transactions.
