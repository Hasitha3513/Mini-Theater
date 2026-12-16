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
  real API. If needed close stale tabs, clear this origin’s site data and restart/reset
  (this intentionally discards local demo records). Recheck before presentation.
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

WP02 advanced campaigns, tier/referral rules, structured CMS/hero and full settings remain
representative/unfinished; saving old catalogue rows is not those new engines. Refund
reference types do not implement refunds. Cancellation/completion preserve approved
invoice/revenue facts; adjustment proposals do not change financial records. See
[EH01 handoff](enhancements/EH_WP01_HANDOFF.md) for full boundaries. Referrals have no actual attribution
or payout. Support has basic enquiries/status, not threaded replies or external sending.

Unresolved production policies and missing historical register details remain in
UNRESOLVED_CLIENT_DECISIONS.md. Do not reconstruct or claim new approvals. Real
integrations, privacy/security, concurrency, tax/refunds and production operations are
future work requiring validated requirements and a separate implementation scope.
