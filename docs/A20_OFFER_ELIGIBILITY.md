# A20 offer management

Staff can publish room-scoped or venue-wide percentage and fixed offers with a venue-local date range, optional membership tier, recurring weekday/time window and reservation limit. Offer cards can use approved local cinema imagery. Published offers appear in the public room catalogue and the customer room selector. The customer can inspect up to eight consecutive starts on the selected venue day for available slots with the winning offer.

The backend uses the existing booking and points ledgers. Membership uses the existing Bronze, Silver, Gold and Platinum thresholds, based on net earned points before redemptions. Recurrences use Monday-to-Sunday weekdays in Asia/Colombo. Fixed discounts are capped at the room base. Only an accepted hold consumes a use. Idempotent retries, expiry, cancellation and refunds never add a use or restore the original use. A PostgreSQL tenant transaction lock serializes global limits across rooms.

Tests cover eligibility, fixed-price bounds, matching slot badges, stale quotes, immutable hold snapshots and a real race for one remaining redemption. The standalone A20 closure advances the broader inventory to 8 Complete, 31 Partial and 0 Pending.

This branch builds on the prior pushed quote branch and excludes earlier uncommitted work.
