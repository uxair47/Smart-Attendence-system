# Design quality bar (anti-"AI slop")

This extends `UI_SPECIFICATION.md`; it never replaces its tokens. The frontend-design skill encourages bold aesthetic risk. Here that risk goes into typography, spacing, hierarchy and table craft, not into new colours, gradients or decoration.

## Before coding any screen
Write five lines: who uses this screen, their single main action, the one thing that must be readable at a glance, which components are reused, what the empty/loading/error state looks like. Then build.

## What generic AI UI looks like — avoid
- Default shadcn look with no decisions made: stock card grids, equal-weight everything, no dominant action.
- Gradients, glass blur, glowing borders, emoji as icons, decorative blobs, stock illustrations, fake crests or logos.
- Four same-size KPI cards with invented numbers; charts that exist only to fill space.
- Every label bold, every container carded, shadows everywhere, centre-aligned body text.
- Lorem-style filler, "Welcome back 👋", vague empty states, buttons that say only "Submit".
- Inconsistent spacing, three different table styles, icon sizes that vary, text under 12px.

## What to do instead
- One dominant action per screen (e.g. Start attendance), everything else visibly secondary.
- Strong type hierarchy from size, weight and colour contrast, not boxes. Tabular numbers for all counts and percentages.
- Dense, calm tables: aligned numeric columns, sticky header, row hover, status as word + colour, quiet row actions.
- Real data only: every number comes from `data/demo/fixture.json` counts. No invented metrics.
- Designed states for every screen: loading skeleton, empty ("No classes this month"), error with a next step, success feedback, below-75% warning.
- Microcopy that says what happens: "Start attendance for Data and Excel", "Close and review", not "Submit"/"Continue".
- Mobile student Scan screen: thumb-reachable primary action, large camera frame, clear scan result states.
- Quality reference: the density, spacing and restraint of Linear, Stripe Dashboard and Vercel Dashboard. Match the qualities; do not copy their brand, logos or exact layouts.

## Self-critique loop (required at end of every UI milestone)
1. Screenshot every built screen at 1440px and 390px (login, 3 dashboards, live attendance, scan, report).
2. For each screen list the 5 most generic-looking things and the 3 clipping, overflow or alignment problems.
3. Fix them. Re-screenshot. Repeat once.
4. Run an audit with the web-design-guidelines skill; fix real issues, list anything deferred.
5. Report: what changed, remaining weak spots, and the screenshots' file paths. Then stop for owner review.

## Acceptance for "not slop"
Looks like one product (consistent components), passes keyboard and contrast checks, no invented data, every state designed, no element without a purpose.
