# Essential enhancement decision register

16 December 2026. Owner conditional approval authorizes this compact baseline and
independent implementation; material unknown rules require clarification. No historical
D-EH definition is invented below.

## Historical D-EH01–D-EH11

| Reference | Status |
| --- | --- |
| D-EH01 | Approval asserted in WP requests; original definition unavailable |
| D-EH02 | Original definition unavailable; earlier WP01 explicitly prefers native SVG and conditionally permits Konva |
| D-EH03 | Approval asserted; original definition unavailable |
| D-EH04 | Approval asserted; original definition unavailable |
| D-EH05 | Approval asserted; original definition unavailable |
| D-EH06 | Approval asserted; original definition unavailable |
| D-EH07 | Approval asserted; original definition unavailable |
| D-EH08 | Approval asserted; original definition unavailable |
| D-EH09 | Approval asserted; original definition unavailable |
| D-EH10 | Approval asserted; original definition unavailable |
| D-EH11 | Approval asserted; original definition unavailable |

Working questions Q1–Q3 are not mappings/replacements for those historical identifiers.

## Material working decisions — confirmed for prototype use

**Q1 — reservation/booking policy.** Proposed configurable demo defaults: new hold
30 minutes, allowed 5–60 minutes, payment submission deadline equals hold expiry,
warning at 5 minutes; extensions initially disabled. Only unpaid/unsubmitted holds may
reschedule. Confirmed cancellation retains paid amount/invoice and never completes a
refund. Completion only after session end. Existing deadlines/snapshots protected.
Alternative: retain old rules and defer affected new operations. Owner selected the proposed option via chat on 16 December 2026.

**Q2 — monetary precedence.** Proposed: highest numeric priority, narrower room scope,
then stable rule ID; reject equal-priority overlaps for identical scope. One eligible
automatic offer; incompatible offers never stack. Percentage fees on discounted room
base, per-line minor-unit rounding. Existing pricing is initial config. Alternative:
retain current pricing and defer affected new rules. Owner selected the proposed option via chat on 16 December 2026.

**Q3 — shared data/migration.** Proposed: versioned migration inside existing canonical
browser repository, preserve all old records/invoices, native SVG layouts with stable
asset IDs; reserve refund records for WP02 without new refund postings in WP01.
Alternative: pause affected model/migration changes. Owner selected the proposed option via chat on 16 December 2026.

## Noncritical provisional defaults

Native SVG/local React, no new dependency; small bounded raster fictional uploads with
explicit consent; metres/0.5m layout grid; generic fictional asset categories; draft-first
publication; new commercial rules inactive until configured. Existing demo currency,
venue timezone, bank warning, seed rates and loyalty defaults remain unchanged.
These values are configurable demo/technical choices, not client production approvals.

## Confirmed integrity and dependencies

Existing-hold timestamps and accepted financial snapshots never rewritten by config.
Identity payment gate and role/ownership/interval/capacity/money validation cannot be
disabled. No staff-created booking, seat reservation, real personal documents, external
services or actual financial transfers. Refund lifecycle/eligibility implementation is
WP02 and must not be smuggled into cancellation/booking changes. WP01 implementation follows the owner-confirmed Q1–Q3 choices; WP02 financial and
publication features remain outside this rapid package.

Q1, Q2 and Q3 are now explicitly authorized provisional prototype rules/architecture.
They are not approved production policy and do not reconstruct original D-EH entries.
