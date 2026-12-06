# UI/UX — Premium departmental SaaS

## Design direction
Aim for a refined, credible academic SaaS product, not a generic admin template or presentation slide. White/off-white workspace, deep ink typography, restrained indigo accent, crisp tables, intentional spacing, elegant interactions. University/DYD name as quiet brand text, no fabricated official crest or decorative campus background. Design the app for real use: quick teacher actions, legible student status and efficient coordinator administration.

## Visual system (proposed starting tokens)
| Token | Value |
|---|---|
| Canvas | #F6F7FB |
| Surface | #FFFFFF |
| Text | #172033 |
| Muted | #526176 |
| Border | #E2E7EF |
| Primary | #4338CA |
| Primary hover | #3730A3 |
| Success | #166534 on #DCFCE7 |
| Warning | #854D0E on #FEF3C7 |
| Danger | #B91C1C on #FEE2E2 |

Use a modern sans font (e.g. Geist if already available; system sans fallback); 14–16px body, 24–30px page titles, 12–13px helper text only where readable. Spacing scale 4/8/12/16/24/32. Cards 12–16px radius, subtle border, minimal shadows. Buttons 40–44px tall; mobile primary targets at least 44px. Use Lucide icons or existing icon set with consistent stroke. No saturated gradients, excessive glass effects, dark dashboard by default, emojis as core icons, random charts, or tiny text. Respect reduced-motion preference. Status uses words + color, not color alone; verify contrast and keyboard focus.

## Shared application shell
Desktop left sidebar 232–248px; brand, role-appropriate navigation, active state, user menu/logout at bottom. Main top bar with breadcrumb/page title, relevant semester/term filter and profile. Content max-width ~1440px with generous padding. Mobile: compact top bar, drawer for staff and clear bottom navigation for student (Home / Scan / History / Profile). No role switcher in authenticated UI. Clearly label fixture preview with persistent Demo badge.

## Screen design briefs
### Login
Centered split desktop or compact single panel on mobile. Brand, "Sign in to DYD Attendance", identifier field with role-appropriate hint (student enrollment or staff email), password visibility, submit, error. No public signup. Real recovery not wired in demo; do not show a dead clickable link. Role selection is only visual preview or input hint, never trust for access.

### Coordinator overview
Header + current term / semester filter. Four meaningful KPI cards (students, teachers, active semesters, below-threshold students). Attendance overview chart from real fixture/query counts, not invented metrics. Below-75% table (student, subject, attended/held, status), upcoming classes and pending correction count. Navigation: Overview, Students, Teachers, Academics, Timetable, Reports, Corrections, Audit. Student/teacher tables have search, filters, clear primary add action, compact row actions and safe deactivate confirmation. Forms have inline validation and cancel. Academics contains term/semester, subject offering and assignment views rather than separate sprawling pages.

### Teacher overview
Greeting + today's schedule, next class with one dominant Start attendance button, assigned subject chips, recent sessions and attention-needed records. No unrelated department records. Live classroom screen: subject/class context, large high-contrast QR (at least ~280px desktop, responsive mobile), expiry countdown, clear closed state, Present/Absent/Pending totals, searchable roster and accessible manual marking. Close button separate from Finalize; finalization confirmation states number still pending and that they become Absent. Show actual server result before success toast. Report view uses same status badges and date filter.

### Student overview
Mobile-first top summary of semester and personal attendance by subject (avoid an official overall aggregate). Prominent Scan QR action. Subject cards show subject title, attended/eligible, percentage, progress and explicit "Below minimum" or "Meets minimum" label. No eligible classes neutral. History grouped by date, subject filter, month/term filter; status and session date. Scanner view uses camera only after permission, includes retry and meaningful invalid/expired/closed messages. If camera not available, ask teacher for manual attendance. Never show success before server confirms.

### Reports and correction review
Consistent compact table, filter chips, empty states, accessible progress bars. Correction queue: student, subject, class date, original/proposed status, reason, requestor, approve/reject confirmation. Audit view read-only. Show timezone-consistent dates.

## Required responsive and state designs
Design representative desktop 1440px and mobile 390px widths; check at 320px, tablet and 1280px. Staff tables may scroll horizontally in contained area; no page-wide overflow. Use loading skeletons, actionable empty states, inline validation, network retry, disabled pending actions, visible focus, success/error toasts with lasting inline state. Fixture previews are not real auth. No dead controls: either wire demo interaction or mark unavailable.

## UI acceptance
Review login + three dashboards + teacher live session + student scanner + reports at desktop and mobile sizes. Consistent tokens, spacing, hierarchy, readable labels, no clipped text or overlap, no meaningless charts. Obtain owner visual approval before locking in the style and integrating all remaining pages. Use browser screenshots from local app for review, not generated mockups as proof of working functionality.
