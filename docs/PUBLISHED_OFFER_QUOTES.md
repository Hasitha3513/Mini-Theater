# Published offer quote eligibility

Offers can publish an optional percentage pricing rule with an Asia/Colombo session-start window, priority, and either a single room or all rooms. Existing display-only offers remain valid. Quote and hold creation use the same server evaluator, reading only active published snapshots.

One discount wins by higher priority, narrower scope and then stable ID. An overlapping published offer at the same priority and scope is rejected. Room percentages and percentage fees use the existing minor-unit calculation. The winning published offer is named in the pricing breakdown and participates in the quote fingerprint. Changes apply prospectively and never rewrite accepted holds or invoices.

Audience and tier eligibility, recurring windows, flat discounts, slot badges and redemption caps require additional live contracts. The broader inventory remains 7 Complete, 32 Partial and 0 Pending, with A20 still Partial for that scope.

This increment starts from the previous published frontend and backend branches. Earlier local edits are excluded.
