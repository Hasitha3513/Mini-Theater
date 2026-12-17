# Refund and catalogue filters

Refund lists can be filtered by status and exact booking reference, with or without the TN- prefix. The backend applies filters before pagination and retains the caller's existing account or staff scope.

Catalogue lists can be searched by draft name. Search is bounded and case-insensitive, and wildcard characters are literal. Published snapshots and operational activation rules stay with the existing workflow.

This batch is based on the existing committed frontend and backend revisions. Earlier working-tree changes are excluded. The broader integration inventory remains 7 Complete, 32 Partial and 0 Pending. Filtering closes a list usability gap. It does not establish live refund provider acceptance or catalogue engine completion.

Verification on 17 December 2026 covered 175 frontend tests, TypeScript, the production build, and synthetic Chromium form checks at 1280×800 and 390×844. The paired backend branch passed 99 tests including the disposable PostgreSQL contention case, migration upgrade, Ruff and mypy.
