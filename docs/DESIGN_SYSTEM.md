# Theater New — shared visual system

CN-04 implementation record, 16 December 2026. Applies to the existing frontend
prototype; it is not approval of production branding or commercial policies.

## Brand and typography

The customer experience uses warm ivory, charcoal and restrained brass, with
cinematic concept photography. Administration uses the same geometry and type,
with quieter slate actions and semantic charts. No gradients on cards or dashboards;
the hero/auth photo overlays serve text legibility.

Self-hosted Lato regular and semibold are distributed as original TTF assets under
SIL OFL 1.1; attribution/license: `public/fonts/LICENSE-Lato.txt`. CSS family alias:
Theater Sans. Georgia/system serif is reserved for hero, editorial programme cards,
room titles and the invoice title. Interface text uses Lato. Font display is swap.
No external font/CDN request is needed. Total font source size is approximately
1.33 MB; WOFF2 optimization remains a delivery optimization, not a new dependency.

## Semantic colors

| Token | Light | Dark | Purpose |
|---|---|---|---|
| --bg | #f5f5f1 | #10191c | Application canvas |
| --surface | #ffffff | #192529 | Cards, dialogs, inputs |
| --surface2 | #f0f3f1 | #233237 | Secondary regions and table headers |
| --fg | #1d2a2e | #edf3ef | Main text |
| --muted | #5f6e72 | #afc0be | Supporting text and chart ticks |
| --border | #dce3df | #35494d | Structural boundaries |
| --accent | #895b25 | #e3be86 | Brand text and selected states |
| --accent-bg | #d9b47c | #d9b47c | Customer primary action |
| --accent-fg | #281e10 | #281e10 | Text on brass |
| --accent-soft | #f8f0e2 | #332e24 | Selected/held surfaces |
| --success | #21734f | #8ad8b1 | Confirmed/approved states |
| --danger | #ae3549 | #ff9eb0 | Rejected/expired text |
| --danger-solid | #ae3549 | #b63a50 | Destructive button surface |
| --danger-fg | #ffffff | #ffffff | Destructive button text |
| --warn | #8b5c20 | #e8c082 | Held/pending states |
| --admin-primary | #3f6b7c | #92b9c7 | Chart and operational emphasis |
| --focus | #2e6d86 | #a4d0e5 | Keyboard focus; light ring on dark sidebar |

Preserve written status labels and dots alongside color. Reserved-hours bars show
confirmed versus held/pending session hours from existing records; they do not
assert true venue utilization or introduce new business calculations.

## Spacing, geometry and hierarchy

Spacing tokens: 4, 8, 12, 16, 24, 32, 48 and 64 px. Radius tokens: 8 px controls,
12 px compact regions/tables, 18 px cards/dialogs, 24 px large photography. Cards
use light borders and restrained elevation; dialogs/menus use stronger elevation.

Desktop content width is capped at 1280 px; operations remain fluid. Page titles
are 30–38 px, section headings 18–26 px and body copy 13–16 px. Small labels are
reserved for metadata. Money and countdowns use tabular numerals.

Shared MetricCard owns KPI structure across customer, admin and finance screens.
Buttons, inputs, cards, badges and Modal remain the existing Radix/CVA primitives.
Reusable quote, notice, loading, error and booking components retain their behavior.

## Interaction and accessibility

- Use a visible 3 px focus ring; preserve labels, skip links and descriptive action names.
- Native selects/forms remain keyboard-operable. Disabled controls stay identifiable.
- Public mobile navigation exposes expanded state and supports Escape.
- Mobile admin navigation is a labeled modal drawer with focus containment, Escape,
  focus return and background scroll locking.
- Radix dialogs retain focus management and Escape. Gallery dialog uses a larger
  image treatment, with accurate single-concept-photo disclosure.
- Use subtle 140–300 ms control/image transitions. Disable transitions/animations
  with prefers-reduced-motion; Motion's existing reduced-motion behavior remains.
- Tables scroll within their containers at narrow widths. Do not hide required actions.
- Invoice print rules remain; no visual design change alters invoice financial facts.

Measured token pairs and live visual/keyboard results are in
`docs/evidence/cn04/after/results.json`. Selected contrast checks do not constitute
formal WCAG or assistive-technology certification.

## CN-05 responsive and accessibility hardening

- Booking progress wraps into complete two/three-column mobile grids; do not clip
  noninteractive steps in a horizontally scrolling strip. Keep the hold timer visible.
- Native upload controls and booking children use `min-width: 0` and a bounded width.
- Scrollable tables are named, focusable regions with column-header semantics;
  sortable headers expose `aria-sort`. Preserve horizontal keyboard scrolling.
- Match heading levels to page sections. Reused room/booking cards accept a heading
  level without changing their visual treatment.
- Client-side navigation updates the page title and polite page announcement, and
  moves focus to main content after navigation. Initial page load retains native
  keyboard order and skip-link behavior. Inputs retain stable names with announced,
  associated errors and required/invalid states.
- Calendar/date and time-slot accessible names contain their visible text. Duration
  and selected time buttons expose pressed state. Guest updates are politely announced.
- Control borders use `--control-border`; footer metadata, weekday headings and
  schedule status badges retain readable theme colors. Disabled dates remain distinct.
- Standalone icon controls target 44px; sidebar search meets the 24px minimum.
  Inline text links and label-associated checkboxes use the applicable target exceptions.
- Focused controls scroll clear of sticky headers. Mobile drawer resizing to desktop
  releases its modal state/body lock and restores focus to a visible control.

See [CN-05 results](CN05_RESPONSIVE_ACCESSIBILITY.md) for scope, automated checks,
keyboard exercises and remaining manual accessibility limitations.
