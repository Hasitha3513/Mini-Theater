# Room categories, staff quote preview and promo codes

- Room categories support draft, publication and activation, room counts and scoped room filters. Staff assign or move rooms explicitly. A stale assignment is rejected, and a published category cannot be deactivated while rooms still use it.
- Staff quote preview uses the same canonical quote and availability checks as booking. Super Admins can preview for a scoped customer or the signed-in account. The endpoint returns no reservable fingerprint and performs no hold or financial writes.
- Promo codes have their own draft/publish lifecycle. Codes are case-insensitive, unique among active published promo codes in the tenant, and can use the existing discount windows, room/tier rules and caps. Apply discount precedence once, count only a winning accepted hold, preserve old quotes, and deactivate by publishing an inactive draft. The code list shows usage and links to staff validation.

In the 39-module inventory, A03 and A23 are complete within their approved in-app scope. A08 has a functional preview with bulk commercial rule administration still open. Totals are 10 Complete, 29 Partial and 0 Pending. This increment starts from the previously pushed A20 branches and excludes earlier uncommitted work.
