# BF-001 — identity workflow correction

Task brief plus owner-supplied Missing Requirements Addendum govern this work.
Baseline baccb7a77b292c8308c32a2317b080049e9eaca4 was verified locally and on origin.
Work branch fix/nic-verification-and-loyalty-rewards; main is preserved.

Root cause: identity and evidence belonged to each booking. reserve created a timed hold
before identity validation; CustomerGuard checked persona, not customer verification.
The old customer identity page required an existing booking and allowed scenario-selected
outcomes. These choices implemented the superseded workflow, not pre-booking eligibility.

Correction checklist: customer-level evidence and rules; structured controlled OCR and
profile comparison; independent system/admin decisions; route and canonical reserve gates;
recheck bank/slip/payment approval; reusable validity; critical-profile/config invalidation;
non-destructive legacy migration; responsive centre/admin review; named acceptance tests.

## Status and transition matrix

| Status | Entry / next action | Booking |
| --- | --- | --- |
| NOT VERIFIED | New or ambiguous legacy account → submit profile/documents | No |
| PROFILE INCOMPLETE | Missing required profile → correct and resubmit | No |
| DOCUMENTS REQUIRED | Required sides absent → replace/select documents | No |
| DOCUMENTS SUBMITTED | Accepted metadata → system evaluation | No |
| SYSTEM VALIDATION IN PROGRESS | Controlled OCR/rules → fail or system approval | No |
| SYSTEM VALIDATION FAILED | Quality/mismatch/rule failure → resubmit | No |
| SYSTEM VERIFIED — PENDING ADMIN REVIEW | All mandatory system rules pass → review | Yes while current |
| ADMIN REVIEW IN PROGRESS | Administrator starts current valid review | Conditional yes |
| ADDITIONAL INFORMATION REQUIRED | Reasoned administrator request → resubmit | No |
| RESUBMISSION REQUIRED | Critical profile/rule revision or admin request → validate again | No |
| ADMIN VERIFIED — FULLY APPROVED | Independent reasoned administrator approval | Yes while current |
| REJECTED | Reasoned rejection → corrected evidence/system validation | No |
| REVOKED | Reasoned revocation → corrected evidence/system validation | No |
| EXPIRED | Timestamp validity exhausted → validate again | No |

Customer status and all intermediate system events are retained in history. Current
eligibility also requires an active customer, valid system evidence, current configuration
revision, no blocking decision and an unexpired approval. Rejection/revocation never
cancels paid bookings or rewrites historical invoices. A newly validated account may
resume its local intended booking path, subject to current availability. No hold/countdown
is created until protected reservation succeeds. Public room/availability/offer browsing
remains open. Existing per-booking identity APIs retain historical compatibility but
cannot grant account eligibility or bypass the account-level bank/slip gates.

## Rules and safety

Default minimum age18 is provisional and configurable. Birthday-boundary age calculation
uses the current Asia/Colombo date. Normalized whitespace/case and synthetic NIC hyphens
are accepted; significant name/NIC/birth-date mismatches fail. Fixture extraction never
automatically changes profile fields. An explicit labelled sample-profile action exists.
Defaults require both synthetic document sides; accepted JPG/JPEG, PNG and PDF, maximum5MB.
Metadata is stored; local uploaded-file previews are transient. Only clearly DEMO-marked
files with explicit fictional-data consent are accepted. No actual OCR/provider or real
identity verification is performed. Structured rules cannot execute arbitrary code.

Account configuration is canonical identity.config, linked from settings categoryF and
reservation settings. Changes append history and increment configVersion. Saved changes
conservatively require new validation. Legacy per-booking policies remain audit snapshots.

## Migration

An optional version1 identity extension is added through the existing staged migration
and verified original backup. Root schema2/business2 and all existing financial/loyalty
records stay unchanged. Legacy booking VERIFIED does not imply customer system approval;
legacy accounts start NOT VERIFIED with a re-verification explanation. Repeat migration
is idempotent. Original source is retained on validation or backup failure; never reset.

## Current validation

17 focused NIC tests include every TC-NIC-01–15; passed. Existing booking suites use
explicit test-only approved-persona fixtures; production seed does not auto-approve.
Superseded per-booking payment-gate assertions were updated to the account-level policy.
Combined regression execution passed124 tests before loyalty-specific cases were added.
Final browser/theme evidence and final counts are recorded in BF001_FINAL_REPORT.md.
