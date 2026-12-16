# Final technical stack

CN-07: preserve the approved existing stack; no dependency changes. Exact direct versions
below are from package.json, with resolutions locked by package-lock.json. Tested runtime:
Node 24.22.0, npm 11.19.1, Linux. Declared Node minimum: 22.12.0.

## Application dependencies

| Package | Version |
| --- | --- |
| @hookform/resolvers | 5.9.2 |
| @radix-ui/react-dialog | 1.3.4 |
| @radix-ui/react-slot | 1.5.3 |
| @tanstack/react-query | 5.108.7 |
| @tanstack/react-table | 8.21.3 |
| class-variance-authority | 0.7.1 |
| clsx | 2.1.1 |
| date-fns | 4.4.0 |
| lucide-react | 0.468.0 |
| motion | 12.43.0 |
| msw | 2.15.0 |
| react | 19.3.1 |
| react-day-picker | 9.14.0 |
| react-dom | 19.3.1 |
| react-hook-form | 7.93.0 |
| react-router-dom | 7.18.7 |
| recharts | 3.11.3 |
| tailwind-merge | 3.7.3 |
| zod | 4.6.7 |
| zustand | 5.1.0 |

## Development dependencies

| Package | Version |
| --- | --- |
| @tailwindcss/vite | 4.3.5 |
| @types/node | 22.20.8 |
| @types/react | 19.3.4 |
| @types/react-dom | 19.3.0 |
| @vitejs/plugin-react | 5.2.0 |
| tailwindcss | 4.3.5 |
| typescript | 5.9.3 |
| vite | 7.3.8 |
| vitest | 3.2.7 |

## Actual architecture

One Vite SPA: public website, customer and administrator route areas. React Router owns
routing; feature screens reuse local shadcn-style primitives (Radix Dialog/Slot, CVA and
Tailwind utilities), not an additional commercial template or overlapping UI kit. Lucide
icons, local Lato fonts, semantic CSS tokens and light/dark/system themes are shared.
Motion supplies subtle transitions; reduced motion is supported. DayPicker/date-fns
handle dates, Recharts charts, TanStack Table records, RHF/Zod auth validation,
Zustand persisted session/UI and TanStack Query request/cache refresh.

MSW intercepts `/api/demo` locally; versioned localStorage stores one canonical fictional
database. Typed mock handlers enforce demo roles/ownership/state transitions; domain
rules implement quotes, interval conflicts, absolute expiry and review/invoice simulation.
Custom proof bytes are locally previewed, not persisted/shared with reviewers. PDF and CSV
are generated locally. Six generated concept room images are not photos of real venues;
Lato license is included in public/fonts. See DEPENDENCIES.md for declared licenses,
without claiming legal clearance.

Vitest tests domain and MSW request integration. Existing standalone Playwright scripts
are optional external QA, not app dependencies. No ESLint or component runner exists.
No FullCalendar, backend, database, real OAuth, banking, payment, NIC or messaging API.


## EH01 / WP01 update — 16 December 2026

No package/lockfile changes or additional dependencies. Native SVG/React supplies the
interactive 2D editor/viewer; existing Radix primitives, DayPicker, Query and Zod remain
in use. Schema2 adds typed enhancement state to the same local repository with additive
migration/recovery, shared availability/pricing/conditions, configuration history and
published/draft layouts/media. New handlers retain the existing MSW role and persistence
boundaries. See enhancements/EH_WP01_HANDOFF.md for actual executed validation: 55 tests
in3 files plus external browser suites; ESLint/component suites remain unconfigured.


## EH02 / WP02 update — 16 December 2026

Existing stack/lockfile unchanged. No dependency installation or new framework. Added
business-model/rules and MSW handlers inside the same schema2 repository, with a versioned
business extension and pre-business recovery copy. Refund journal, immutable invoice
presentation, stable point/benefit/referral events and publication/configuration snapshots
are shared across applications. Native React/HTML renders structured CMS, ads, trees,
settings and video; one23,871-byte original silent WebM adds no player dependency.
Current validation:77 unit/request tests in4 files, typecheck/build pass. Latest browser
results are in enhancements/EH_WP02_HANDOFF.md; ESLint/component suites still absent.


## EH03 integration update

No package/lockfile changes, installs or new UI framework. Existing native details/summary,
Lucide and shared tokens provide grouped navigation. Typed availability DTOs now expose
shared eligible offer names; the existing room gallery reuses SafeVisual/local WebM.
Availability preserves buffers from either adjacent allocation. SVG ink is derived from
fill luminance. Existing Vitest/MSW and external Playwright/axe validate the integration;
current executed counts and limits are in enhancements/EH03_FINAL_REPORT.md.


Full integration recovery (16 December2026): approved dependencies unchanged, tested
Node24.22.0/npm11.19.1. Root schema2/enhancement1/business2; explicit historical migration,
staged validation and verified raw recovery snapshots. Whole-repository export is separate
from configuration-only export. See enhancements/FULL_INTEGRATION_REPORT.md.


BF-001: no dependency changes. Optional canonical identity extension version1 uses
existing Zod/MSW/React Query, structured rules and controlled fictional OCR. Root schema2
and business2 stay unchanged. One loyalty ledger remains; optional benefit/reward fields
and stable adjustment/redemption IDs extend existing models. See bugfixes/BF001_FINAL_REPORT.md.
