# Frontend authentication integration — 2026-12-17

Status: locally implemented integration pilot; cloud end-to-end acceptance remains blocked by missing development configuration.

## Scope and isolation

Demo mode remains the default and retains the existing public/customer/admin prototype and canonical mock records. Opt-in live mode uses a separate application shell: it never maps demo personas to backend accounts or exposes mock business operations as authenticated production functionality. MSW starts only in demo mode; an old controlling mock worker requires a reload after removal.

The official Firebase web SDK (13.5.1) provides Identity Platform email/password, Google popup, email verification, recovery and TOTP challenge/enrollment interfaces. Provider credentials, challenges and invitation tokens remain in memory. FastAPI owns HttpOnly cookie sessions and PostgreSQL roles; `/me` is authoritative. Mutations use credentials plus CSRF protection. No client-supplied demo role or bearer header is sent to the backend.

Routes: `/login`, `/admin/login`, `/register`, `/verify-email`, `/forgot-password`, `/reset-password`, `/auth/action`, `/staff/accept-invitation`, `/security`, `/account/*`, `/admin/*`. Staff invitation management requires a server super_admin role. Invitation acceptance requires matching verified identity and fresh MFA, then reauthentication. Live booking/payment/NIC/business modules are not connected in this increment.

## Development setup

1. Use Node >=22.12 and `npm ci`.
2. Copy `.env.live.example` to an ignored `.env.local`, and provide the public Identity Platform web configuration. Never put service-account credentials in VITE variables.
3. Set VITE_AUTH_MODE=live. API base defaults to `/api/auth/v1`.
4. Start the backend using its README; default local upstream is http://127.0.0.1:8080. Set AUTH_PROXY_TARGET to that loopback address for Vite development.
5. Run `npm run dev`. Place a trusted local HTTPS reverse proxy in front of Vite, preserving Host, Origin and forwarded protocol. Do not bypass browser certificate warnings. Configure backend allowed origins and cookie settings for the exact HTTPS frontend origin.
6. Configure Identity Platform authorized domains, Google provider, email action handler `/auth/action`, verification/reset action URLs and TOTP. Configure backend project/tenant consistently. Run the existing interactive backend bootstrap for the initial administrator.
7. Use same-origin HTTPS routing in deployment. Vite preview does not provide the development API proxy. Cross-origin deployments require exact CORS/origin and cookie review; no wildcard origin.

Do not enable live mode on a shared production site until real-provider acceptance is complete. To restore the prototype, unset VITE_AUTH_MODE (or use demo) and restart/rebuild.

## Actual validation

- Production demo build, live-mode build and TypeScript: passed.
- Unit suite: 162 tests across 10 files, including 23 authentication client/SDK tests. Provider SDK is mocked in these tests; these are not real-cloud sign-in results.
- Browser: all 12 listed route groups rendered at 1280x800 and 390x844; no horizontal overflow. Missing configuration disables provider actions. Protected account/admin routes fail closed. Live booking route displays the integration boundary.
- Mobile light and dark login inspected; invitation URL fragment scrub observed. No captured browser console errors in the inspected live tab.
- Desktop login document height852px, registration962px; mobile login871px, registration982px. Forms scroll vertically rather than clipping controls.
- No frontend lint script exists. No hosted browser or real-provider E2E test executed.
- Runtime dependency audit: zero advisories. Full audit reports three existing development-tool advisories (Vitest, @vitest/mocker, tinypool); no unrelated major-version upgrade applied.
- Evidence: ignored local `docs/evidence/auth-integration/` contains before/demo login, live desktop/mobile screenshots and geometry.json.

## Outstanding configuration and delivery

The owner answered “ok” to project/region/domain questions without providing values. Project ID, region and HTTPS domains remain unset. The installed gcloud Snap cannot launch because of a host snap-confine/capability error. No GCP resources, users, emails or MFA enrollments were created. Real Google popup, email delivery/actions, TOTP enrollment/sign-in, cookie exchange and staff invitation acceptance remain unverified against GCP.

Screening uploads to GCS remain a separate backend integration; no new public upload endpoint was added. Bookings and financial workflows remain simulated. Backend source was unchanged in this increment. The owner subsequently authorized committing and pushing this frontend integration to Mini-Theater on a separate branch. Unrelated pre-existing frontend changes remain local and excluded from this commit.

## Commit-isolated validation

The exact staged snapshot was extracted and checked separately from unrelated local changes before delivery. Type-check and production build pass. The suite reports 161 passed / 1 failed: the pre-existing ended-session test in tests/enhancements.test.ts assumes a fixed 26-hour clock advance and receives409 instead of200. The working tree already contains a dynamic end-time fixture correction, but that unrelated change is deliberately excluded from this authentication commit. The complete local working-tree suite previously passed162/162. All23 new authentication tests pass in the isolated snapshot. No claim of a fully passing committed suite is made.


Later business integration: see BACKEND_INTEGRATION_REPORT.md for current scope and validation. The authentication-only and commit-isolated results above are historical checkpoints.
