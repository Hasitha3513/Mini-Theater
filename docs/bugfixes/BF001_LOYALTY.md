# BF-001 — Customer Loyalty & Rewards

Root cause: customer loyalty and rewards URLs rendered the same undifferentiated
CustomerBenefits screen. Admin loyalty/reward links both led to the same settings form.
The balance and redemption event repository were already shared; creating another
programme, balance or rewards service would have introduced duplication.

## Canonical responsibilities and hierarchy

One domain owns business.settings.loyalty, business.points, business.rewardEvents and
business.benefits. No second balance exists. Balances, expiry/FIFO consumption, reversal
obligations, membership tier and eligibility are derived by loyaltyState. Existing earned
points, redemption records, referrals and accepted financial snapshots remain unchanged.

Administration: /admin/loyalty/:section; /admin/rewards opens the same domain catalogue.
Existing /admin/operations/loyalty remains compatible. The hierarchy is:

- Overview.
- Loyalty Programme: Programme Settings; Membership Tiers; Points Earning Rules;
  Points Redemption Rules; Points Expiration Rules.
- Customer Memberships: Members; Points Balances; Membership History.
- Membership Benefits: Benefits Catalogue; Tier-Based Benefits; Benefit Eligibility Rules.
- Rewards Management: Rewards Catalogue; Reward Categories; Reward Eligibility; Redemption Rules.
- Transactions: Points Earned; Points Redeemed; Points Adjustments; Points Reversals.
- Reward Redemptions.
- Reports & Analytics.

Programme forms reuse the canonical configuration centre. Rewards have one dedicated
catalogue editor, linked rather than duplicated inside programme settings. Tier-based
benefits are configured separately from explicit point redemption. Member views and
reports derive current membership/point totals and ledger events, not fabricated prior
tier changes or a separate historical membership database.

Customer: /account/loyalty is My Loyalty & Rewards; /account/rewards remains compatible.
One navigation entry with sections Loyalty Overview, My Membership, My Points,
My Membership Benefits, Available Rewards, Redeem Rewards, My Redeemed Rewards,
Points History and Reward Redemption History. Automatic benefits are clearly separate
from point-cost rewards. Reward cards enforce eligibility, stock, validity, individual
usage limits, balance and reversal obligations; service operation repeats these checks.

## Rules and integrity

Existing default earning remains floor(eligible paid minor units /10000), i.e.1 point per
LKR100; configured rates and optional tier multiplier apply to future approved events.
Existing thresholds and balances are preserved. Expiry remains disabled by default and
saved for new awards only. Accepted price snapshots and discount precedence stay intact;
no stacking by default. Direct referral rules are unchanged; indirect rewards disabled.

New optional tier fields default to no benefit: birthdayPoints0, earningMultiplier1,
no service or exclusive promotion. These are provisional configurable demo additions.
When explicitly configured, new approved bookings award birthday points once/customer/
venue year on the birthday, use the tier multiplier and grant one linked complimentary
service benefit per booking. Existing processed bookings are never retroactively awarded.
Exclusive promotion information complements existing tier-scoped commercial eligibility;
no independent hidden discount is created. Service benefits use the existing one-source
pricing and acceptance-consumption lifecycle, including its disclosed restoration limit.

Rewards use optional category/tier eligibility/global availability plus existing points,
activation, date windows, per-customer limit and benefit validity. Existing rewards retain
their IDs and fields. Defaults are evaluated without rewriting historical records.
Both current and legacy endpoints delegate to redeemReward. Legacy requests without a key
use one stable customer/reward request identity; a distinct intentional redemption supplies
a fresh explicit key. Each redemption requires a stable request key: duplicate same-key requests return the
existing outcome, conflicting use is refused. UI retains its key across retries and
blocks duplicate in-flight actions. Points debit exactly once in rewardEvents.

Reasoned super-admin point adjustments append stable idempotent Adjustment events.
Negative adjustments cannot exceed available points and consume unspent lots; original
earnings/redemptions are retained. No customer adjustment privilege or actual cash charge.
Refund approval does not reverse points. Explicit completion reverses newly earned
booking/bonus points proportionally and once; legacy awards remain. Cancellation alone
never posts refunds or reverses points. No unconditional cancellation entitlement is added.

## Boundaries

Fictional, single-browser simulation. Current member/report views are representative
analytics, not complete historical BI. No production identity, accounting, reward payout
or messaging service. Existing accepted-hold benefit restoration limitation remains.
No loyalty schema reset or balance migration was necessary: new fields are optional,
current canonical data and integrity controls are reused. Results: BF001_FINAL_REPORT.md.
