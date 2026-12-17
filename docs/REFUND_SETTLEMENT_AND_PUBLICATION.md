# Refund settlement and public catalogue

Approval reserves the approved amount without posting an entry. Cancellation releases the reservation through its terminal state. Completion now requires a read-only settlement reader and a matching final receipt for the refund, invoice, LKR currency and reserved amount. Sample invoices cannot complete. The receipt ID is consumed once across refunds, and a completed refund retry does not post again. The adapter is unset by default. Tests inject synthetic receipts. There is no transfer initiation.

Active published content and offers render as plain text on the public room catalogue. Draft edits remain private until published, including edits that deactivate a listing. The public engine does not affect price or offer eligibility. Other catalogue kinds retain their existing scope.

This increment was built from the previously pushed filter branches. It excludes the earlier uncommitted work. The broader 39-module inventory remains 7 Complete, 32 Partial and 0 Pending. Production settlement acceptance, offers tied to quotes and fuller CMS coverage remain open.
