# Client demonstration guide — 28 minutes

## Product introduction

“Theater New is an interactive frontend prototype for private cinema-room reservations
and business operations. A single fictional booking flows from customer selection to
staff review, confirmation, invoice and dashboards. All identity, payment and account
operations are simulated. Secondary business modules show representative interactions.”

## Existing saved-data recovery

Use `fix/theater-new-full-integration`. Existing original/EH01/earlier EH02 storage is
upgraded additively with a verified recovery snapshot; no reset is required. The affected
actual browser was recovered and its exported records checked against the original.
If recovery blocks, use **Export original saved data** in the error panel, retain the
private JSON and report its failure path. Never publish that export or clear storage as
a repair. Demo tools provides the same full-repository export after successful loading.
Existing refund/referral programmes can remain disabled by saved settings; explicitly
activate them in the configuration centre before demonstrating those optional scenarios.
The normal booking flow does not require resetting the user's records.

## Prepare before presenting

1. Extract the ZIP and open a terminal in its root. Use Node 22.12+ and npm.
   Run `npm ci`, `npm run typecheck`, `npm test`, `npm run build`.
2. Recommended presentation mode: `npm run preview -- --port 4179 --strictPort` →
   http://127.0.0.1:4179. Development alternative: `npm run dev -- --port 5173 --strictPort`
   → http://127.0.0.1:5173. Use **one origin** throughout; ports have separate data.
3. Enable Service Workers in a recent browser, check home/rooms/admin startup. Do not
   open index.html directly. Stop another process or choose a free port if it is occupied.
4. `/admin/login` → Enter as super administrator → Demo tools → Reset fictional data →
   confirm. Check the 39-module menu and fresh dashboard. Do not advance the demo clock
   until the normal booking is submitted. Keep a single writer tab.
5. Only fictional names/@example.test addresses and included sample slips. No external
   payment, Google, bank, NIC, email or SMS operation will occur.

## Personas

| Persona | Entry |
| --- | --- |
| Customer Asha | `/login`: asha@example.test / demo1234; simulated Google signs into Asha |
| Fresh customer | `/register`: unused fictional @example.test email, name, demo1234, accept terms, Simulate email verification |
| Administrator | `/admin/login`: Enter as super administrator; no password |
| Payment reviewer | `/admin/login`: Enter as payment reviewer; four permitted module areas |

Demo tools switches fixed roles and restores the last demo customer. For a seeded pending
record owned by Nimal use nimal@example.test / demo1234; Maya owns a second confirmed
seed (maya@example.test / demo1234). These are fictional fixtures, not real credentials.

## Presentation sequence

| Elapsed | Segment | Actions and expected result |
| --- | --- | --- |
| 00–02 | Introduce scope | Use the introduction; explain public/customer/admin and simulation boundaries |
| 02–04 | Public discovery | Home → Our rooms; search Aurora, open details, enlarge the concept photo, view capacity and hourly rate |
| 04–08 | Create reservation | Sign in Asha or register/verify a fresh customer. Check availability → tomorrow, 10:00, 2 hours, 1–2 guests. Add Cinema snack platter, review, apply WELCOME10. Fresh total LKR 6,900 = 6,000 room + 1,200 extra + 300 fee − 600 discount + zero demo tax. Reserve and note TN reference. Reload once: deadline stays the same |
| 08–11 | Identity and payment | Continue to identity: choose Pending then Verified (optionally show Failed before Verified). Bank instructions say NOT A REAL ACCOUNT. Continue to slip → Use included fictional sample slip → submit. Expect Pending Payment Verification; no actual payment |
| 11–15 | Admin review | Demo tools → Switch to demo administrator. Open Payment Verification, locate the same reference, inspect synthetic proof/amount/NIC and approve → confirm. Show confirmed status and linked invoice. Explain repeated approval is refused |
| 15–18 | Customer records | Demo tools → Switch to demo customer. View confirmed booking, Payments/Transactions, invoice → Download PDF (optionally Print), Notifications and Loyalty. Compare reference/amount and shared dashboard totals |
| 18–22 | Business operations | Show A19 advertisements/A20 offers and A23 code catalogue; WELCOME10 already demonstrated. Show loyalty balance and rewards; optionally create an Active 20-point reward and redeem with sufficient points. Copy referral code/link, explain sample attribution. Show Income/Expenses and Finance/Reports date/room filters and CSV; create a small Recorded fictional expense if time allows |
| 22–24 | Themes/mobile | Header theme button cycles system/light/dark. Show both themes; resize to 768px and 390px. Demonstrate mobile admin drawer/Escape, scrolling tables, booking progress and countdown |
| 24–26 | Failure branch/reset | Use a separate hold or a restored held seed to show instant expiry. Explain synthetic NIC rejection and reasoned payment rejection/resubmission. Super-admin → Demo tools → Reset fictional data → confirm. Verify fresh held/pending/confirmed fixtures |
| 26–28 | Limits and discussion | Explain representative modules, fixed policies and no real integrations. Show all 39 modules in the inventory; confirm next production decisions separately |

Do not promise a full enterprise engine from a catalogue editor. Customer History is
read-only derived booking data; Details/search/CSV work and editing is intentionally
unavailable. Do not reset or expire the active normal-flow hold before sample submission.

## Optional expanded branches

- Reject a submitted slip with a fictional reason, return to its owner, submit revised
  sample and approve. Correction retains the interval; no real refund/retry SLA implied.
- A04 Availability: pick one room/date → Add block for a free interval → save; customer
  availability becomes unavailable. Remove block with confirmation. Do not block the
  interval used for the normal walkthrough.
- A19: create an Active fictional advertisement and inspect its title in the homepage
  promotion near the bottom. Deactivate after demonstration. Campaign/discount catalogues
  are representative; executable booking codes are A23.
- A28: New fictional record → category/amount/status Recorded → save. Finance expenses/net
  update. These are illustrative records, not real bank/accounting operations.

## Recovery

Known intermittent MSW update warning can occur during rapid reloads. Prepare/check the
chosen origin in advance. If the page genuinely cannot start, preserve screenshots,
restart the local server and, if necessary, clear only that demo origin’s site data,
reload and reset. This discards demo changes; do not clear unrelated browser data.
Use a fresh unused fictional email after reset, and rerun the normal journey before
presenting. Never work around a mock error by connecting a real service.

## EH03 enhancement demonstration — current 28-minute sequence

Use the enhancement branch checkout rather than an old CN-07 ZIP. Start with the commands
above; dev5173 or compiled preview4179, one origin and one writer tab. The original
sequence above is historical; this sequence includes the current enhancement studios.
Never upload real identity/slip/customer records or present a simulated transfer as paid.

| Minutes | Demonstration |
| --- | --- |
|0–2 | Introduce the fictional frontend prototype, conditional coverage and same-origin records. Admin login, reset; show grouped operations navigation and preserved39-module menu |
|2–5 | Public rooms/search, room details/galleries. In Room studio edit a draft, keep an image and add the included synthetic video, explicitly publish with impact acknowledgement where requested; show gallery playback. In2D designer add/select/move/undo, save/publish and show customer zoom/object information; no individual-seat booking |
|5–7 | Operating hours/closures and pricing/promotion configuration. Create a published20% offer for Aurora after18:00, valid tomorrow, with a unique name. Show homepage/offers/room, calendar star and actual slot marker, then shared quote. Acknowledge preserved future bookings if changing their operational hours |
|7–13 | Customer `asha@example.test` / `demo1234` (or register a new fictional account). Select available room/date/time/duration/guests, add a snack, review itemized price and reserve. Show timestamp countdown and refresh recovery. Complete synthetic NIC; if manual review configured, switch admin to approve evidence. Show NOT A REAL ACCOUNT instructions, included slip, pending queue, admin approval, customer confirmation/invoice/PDF/history/notifications |
|13–17 | Customer Refunds → select an approved paid invoice, request amount/reason and synthetic supporting note. Admin Refund management → start review → partial approval; show zero completed-refund total. Begin processing → explicit completion. Show separate journal, customer transaction/notification and unchanged original invoice. No actual funds transferred |
|17–20 | Loyalty profile/progress/history. Configure a1-point demonstration reward in configuration H if the seeded rewards exceed balance; redeem once, show limit and earned fixed/service benefit. In referral hierarchy link two synthetic customers, show pending relationship and expansion; qualification requires a later approved booking. Indirect rewards stay disabled |
|20–24 | CMS studio: draft an About text block, preview, save and prove website unchanged; publish, refresh About, then edit another private draft. Advertisement studio: publish a sample home/room/banner placement, open customer placement and note simulated metrics. Hero studio: preview/publish static, slideshow or silent-video mode; show muted media/reduced-motion fallback |
|24–27 | Configuration centre A–P search; change a harmless business label with reason/save confirmation, view shared footer/new invoice presentation. Show settings export/import as unsaved draft, discard, history and locked integrity fields. Demonstrate light/dark, narrow mobile layout, keyboard navigation and a dialog |
|27–28 | State remaining limitations and client decisions. Reset fictional data explicitly if appropriate; reset removes published demo changes. No website deployment, real identity/payment service or production-readiness claim |

Optional negative branches: instant hold expiration/released interval, conflicting booking,
failed NIC, rejected slip/correction, refund info-request/resubmission/rejection/cancellation.
Original browser regression executes these core scenarios; do not compress all branches
into the normal28-minute walkthrough. Changing hold duration affects new reservations;
existing timestamps and accepted invoice/price/identity-policy snapshots stay preserved.

Terms/privacy retain baseline fictional copy. Additional refund/cancellation/booking policy
pages can be created/published through their CMS destinations; no approved legal copy is
shipped for those destinations. Explain provisional defaults, not legal entitlements.
Room video is original synthetic artwork; arbitrary uploaded video is not implemented.
Exact master Section23 settings reconciliation and broader production requirements remain
open. See enhancements/EH03_FINAL_REPORT.md and KNOWN_LIMITATIONS.md before presenting.

## BF-001 updated opening sequence

Before the booking walkthrough, sign in as Asha Demo and attempt a booking: it redirects
to `/account/identity` without starting a countdown. Confirm fictional-only consent;
explicitly choose **Use fictional profile matching sample**, then included synthetic
front/back documents. Run controlled OCR: mismatch/unreadable samples demonstrate failure;
matching adult grants **System Verified — Pending Admin Review**. Resume intended booking.
The resulting hold starts the configured countdown; account verification is reused for
payment and later bookings. No repeated per-booking NIC submission is required.

Administrator `/admin/nic-verifications`: review sample profile/extraction/rule comparisons
and history, enter a fictional reason, start review and fully approve. Rejection or
revocation blocks new booking/payment access but does not cancel existing paid bookings.
Changing critical identity data or saving rule changes requires re-verification.

Show `/admin/loyalty` hierarchy: programme/tier settings, current members/ledger, automatic
benefits and separate rewards catalogue. Create a fictional reward at `/admin/rewards`.
Customer `/account/loyalty` shows membership benefits separately from point redemption;
redeem and show one shared balance/history change. Completed refunds reverse eligible
new points; cancellation alone does not. Preserve existing user data; reset only a
separately approved disposable demonstration session.
