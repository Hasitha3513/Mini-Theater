# Known limitations — final prototype

## Acceptance findings

- **CN-06 DEF-01 corrected:** Customer History is derived/read-only. The unsupported edit
  action is absent; direct catalogue mutation is denied without altering booking records.
- **CN-06 DEF-03 corrected:** Empty customer booking/payment headings are now h2; focused
  desktop/mobile light/dark axe checks verify these states.
- **DEF-02 remains, nonfatal:** During repeated navigation/reload, Chromium can emit
  `Failed to update a ServiceWorker ... Not found`. Core journeys still complete. The
  installed MSW 2.15.0 invokes an existing registration update without awaiting its
  promise. No dependency patch, API monkeypatch or global error suppression is shipped.
  Use a prepared localhost/secure origin with the worker enabled and one writer tab.
  A genuine startup failure displays the existing local-mock error rather than using a
  real API. Close stale tabs and restart before presentation. Export saved data before any
  separately authorized reset; never clear data as an automatic migration remedy.
- **DEF-04 remains:** Zod comment annotation warnings and main chunk >500KB; build passes.
- No ESLint or dedicated component suite. Screen-reader, physical-device/printer,
  Firefox/Safari, complete zoom/text-spacing and formal WCAG 2.2 AA audits outstanding.
  Axe incomplete cases still need human review; no blanket conformance claim.

## Demonstration boundaries

All persons, bank instructions, identity samples, documents and transactions are fictional.
The shared password and role switcher are public demo controls, not production security.
MSW/localStorage is a single-origin browser mock, not a database or transactional booking
service; different ports/browsers have independent state. Reset erases fictional changes.

Custom proof bytes are local previews only; reviewer sees safe metadata/synthetic sample,
not the chosen document. Do not upload real records. Generated invoices use fictional
zero tax and simple ASCII-safe text; no legal invoice/accounting certification or physical
printer test. Expiry is timestamp-based; submitted review/correction retains the interval
under provisional rules, not a production SLA/refund promise.

EH01 now provides editable published galleries, synthetic full profiles, native SVG
layouts, inventory, five calendar views, configured hours/durations and commercial rules.
Availability remains per-room, not a catalogue-wide date filter. Video is an explicitly
synthetic storyboard, not file playback/upload. Small consent-gated raster images only;
no cloud media/storage. Categories are labels rather than a separate taxonomy engine.
Pricing preview uses saved active rules. Offer reserved-use counts include accepted holds
and are not restored on expiry/cancellation. Extensions remain disabled by owner choice.
Synthetic password changes update an indicator; the public demo password stays demo1234.
Single-origin browser storage has no transactional multi-writer guarantees. Sampled
axe scans do not validate all custom SVG colors or assistive-technology interactions.

EH02 implements a separate simulated refund lifecycle/journal, configurable loyalty and
direct-referral benefits, structured CMS/ad/hero publication and a16-category settings
centre. The missing enhancement master Section23 individual fields remain unverified;
owner authorized a documented provisional fallback, not exact completeness. See
[settings register](enhancements/EH02_SETTINGS_REGISTER.md) and
[WP02 handoff](enhancements/EH_WP02_HANDOFF.md). Cancellation never refunds automatically.
Completed refund journals preserve the original invoice/paid snapshots; only new points
reverse proportionally, with visible redemption shortfalls and no cash charge. Referral
rewards are flagged for review, never automatically clawed back. Indirect rewards off.

New multimedia supports one original silent local WebM and bounded raster imagery;
arbitrary video upload/transcoding/remote embeds are absent. Settings export/import
covers business plus booking/identity configuration, not a whole-data backup. Some
production-oriented settings are explicitly labelled local previews. Earned booking
benefits are consumed at reservation acceptance; restoration after unpaid hold expiry/
cancellation is not implemented. Ad metrics are simulated session/day-deduplicated
counts; display frequency is local-session only. CMS navigation/footer extend or replace
their managed sections while original application shells remain. No real analytics,
legal policy, security, messaging, entitlement or financial service is implied. Referrals have no actual attribution
or payout. Support has basic enquiries/status, not threaded replies or external sending.

Unresolved production policies and missing historical register details remain in
UNRESOLVED_CLIENT_DECISIONS.md. Do not reconstruct or claim new approvals. Real
integrations, privacy/security, concurrency, tax/refunds and production operations are
future work requiring validated requirements and a separate implementation scope.


## EH03 acceptance clarification

Current enhancement readiness is CONDITIONAL, superseding historical CN-07 readiness for
this expanded scope. Exact master Section23 fields/D-EH definitions remain unavailable;
owner authorized the documented fallback. Room galleries now play the existing original
synthetic WebM; arbitrary video upload/transcoding remains absent. Additional CMS policy
pages require content/publication; no approved legal policy copy is supplied.

EH03 fixes missing slot-offer annotations/base-value/persona alignment, both-allocation
turnaround buffers, unavailable-room headings/return actions, custom SVG ink contrast and
native gallery/offer accessible labels. Existing confirmed bookings affected by explicitly
acknowledged later hours/closure changes are preserved for manual operational review;
new reservations cannot bypass current hours, closures, conflicts or past-date checks.
Known nonblocking build/MSW warnings, local-only concurrency/storage limits, representative
legacy catalogues, settings-field reconciliation and full assistive-technology/cross-browser
certification remain as documented. No real banking/identity/customer information is used.


## Full integration recovery update

The actual early EH02 version1 settings/array mismatch is corrected by versioned additive
business revision2 migration. Verified private recovery export, field-by-field preservation,
actual browser recovery and migrated integration results are recorded in
[the current report](enhancements/FULL_INTEGRATION_REPORT.md). Supported historical data
is not replaced by seeds. Unknown versions, missing historical collections and invalid
references remain blocked with export/recovery guidance. Automatic reconstruction of
arbitrary damaged records is deliberately unsupported. Recovery copies consume browser
quota; failure to verify one blocks migration save. Exported raw records remain private.

## BF-001 boundaries

Identity uses controlled fictional OCR fixtures, not real document extraction or actual
authentication. Local selected-file previews disappear on navigation; administrators see
synthetic fixture/metadata previews, never retained user file bytes. Only DEMO-marked files
are accepted. System and administrator approval are independent; fixed demo personas and
browser storage remain simulation controls, not production security. Legacy account
verification starts unverified even when historical bookings were verified. Rule revision
changes conservatively require fresh validation. Future production checks need trusted
server-side evidence, secure storage, independent identity providers and concurrency.

Loyalty member history/reports derive current memberships and point/redemption events,
not a complete historical tier-transition warehouse. Optional birthday/multiplier/service
benefits are configurable provisional defaults, not production entitlements. No historical
points are recalculated. Existing referral and accepted-benefit restoration limits remain.
Raw full-repository export includes new identity records/rules; legacy settings-only export
covers business and booking configuration and is not a complete identity-data backup.
