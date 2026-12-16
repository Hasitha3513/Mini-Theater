# WP02 prerequisites / next-package handoff

16 December 2026. WP01 foundation is implemented and validated; WP02 is not delivered.
This replaces the earlier interim blocked status. Original EH00/D-EH definitions were
not supplied: the owner authorized an essential baseline and Q1–Q3 provisional choices.
Read EH_ESSENTIAL_BASELINE.md, EH_DECISIONS.md, EH_TRACEABILITY.md and EH_WP01_HANDOFF.md.

Continue on `feat/theater-new-enhancements`, preserving main and local changes. Resolve
WP01 implementation SHA from the handoff file Git history. No remote synchronization or
WP03 work has been performed. No new planning gate is inferred for already authorized
work; clarify only material missing business decisions before affected implementation.

Next scope: EH-15 refunds; EH-18 ads; EH-19 loyalty; EH-20 referrals; EH-21 CMS;
EH-22 hero; full EH-23 A–P configuration centre. Current source contains only existing
representative functionality for those areas and a typed refund-reference foundation.
No new refund, advertising attribution, loyalty ledger, referral payout, CMS publication
or configurable hero engine is claimed.

Reuse schema-2 canonical repository, Zod commands, configuration version/history,
shared scopes/evaluators, role guards and query invalidation. Preserve accepted invoices,
quotes, timestamps and published/draft privacy. WP02 schema changes need additive
migration/validation and regression coverage, not separate booking/financial stores.
Refund lifecycle must distinguish approval from explicit completion, cap remaining
refundable amounts, and post a separate exactly-once financial event only on completion.
Keep referral anti-cycle/self/duplicate controls and indirect rewards disabled unless
explicitly approved. Full A–P settings details missing from original EH00 must not be
invented as production approval. Current Q1–Q3 apply only as recorded demo choices.

Recommended next task: execute the authorized WP02 package against this foundation,
then consolidate WP03 acceptance/package and synchronize remotely only as authorized.
