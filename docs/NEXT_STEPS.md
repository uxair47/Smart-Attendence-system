# Development sequence — small departmental demo

## Frontend redesign review — 2026-12-07

Review the new entry and all nine working demo screens using the walkthrough in CURRENT_STATUS.md and the before/after captures in artifacts/redesign. The next gate is owner visual approval. Backend integration requires a separate milestone.

## Phase 1D stop point — 2026-12-07

Final frontend integration and prototype readiness are complete for personal review. Start at `http://127.0.0.1:3000/preview/login`; follow [PHASE_1D_REVIEW.md](PHASE_1D_REVIEW.md). Wait for explicit final frontend approval. Do not begin Phase 2, real auth, Supabase, migrations, remote deployment, commit or push under this milestone. Older Phase 1C stop points below are historical.

No calendar commitment. Advance by acceptance gate rather than arbitrary deadline. Do not start all phases simultaneously. The Phase 1C.2 stop point is recorded at the end of this file; older checkpoint instructions below are historical.

| Phase | Deliverable | Exit gate |
|---|---|---|
| 0 Inspect — complete | inventory existing files, routes, dependencies, docs, DB and gaps | owner approved Phase 1 plan with the checkpoints below |
| 1A Foundation - officially approved | Next.js/TypeScript/Tailwind/shadcn setup, design tokens, typography, navigation, typed fixture adapter and shared attendance calculations | installed/pinned dependencies; lint, typecheck, calculation tests and build pass |
| 1B Coordinator - officially approved | responsive Coordinator overview with meaningful fixture metrics and interactive filters | browser tests, screenshot critique/refinement and accessibility audit complete; owner visual approval received on 2026-12-06 |
| 1C / Phase 1 remainder - not authorized | login, Teacher and Student dashboards, representative live attendance, scanner and report views using explicit fixture preview | owner-approved continuation after Phase 1B; no backend integration |
| 2 Data & auth | migrations, RLS, isolated Supabase, deterministic fixture seed, three real roles | auth + access tests pass; no real data |
| 3 Academics | coordinator lists/forms, teacher assignment, enrollment, timetable | validated DB operations and role-scoped views |
| 4 Attendance | teacher session start, QR, student scan, manual, close/review/finalize | end-to-end class works with transactional security |
| 5 Reports & corrections | monthly/semester counts, warnings, correction queue and audit | calculation and correction tests pass |
| 6 Demo polish | accessibility, responsive states, camera/network test, repeatable setup and walkthrough | acceptance checklist and honest limitations documented |

Start with `prompts/01_INSPECT_AND_PLAN.md`. After review, use `02_BUILD_UI_FOUNDATION.md`. For later phases use `03_IMPLEMENT_NEXT_PHASE.md`. Start a fresh Codex thread when changing phases or when context is crowded; files hold the persistent context. No real deployment or future expansion tasks in this plan.

## Current checkpoint - 2026-12-06

1. Phase 1A and the refined Phase 1B Coordinator dashboard are officially approved. Preserve the approved screenshots and review record.
2. Complete the authorized initial local Git commit on main; see GIT_PREPARATION.md for exclusions, secret/license inspection and the exact commit message. Use only the author identity supplied by the owner if none is configured.
3. Stop after the local commit. Do not create a GitHub repository, add a remote or push without separate approval.
4. Phase 1C and all remaining dashboards, authentication/Supabase integration and Phase 2 remain unstarted and require explicit approval.

## Phase 1C.1 stop point — 2026-12-06

Teacher and Student fixture dashboards are the only work authorized in this checkpoint. Review the captured desktop/mobile screens. Login, detailed reports, QR simulation and backend integration remain later checkpoints.

## Phase 1C.2 stop point — 2026-12-06

Login interface and role-scoped fixture reports are the complete current checkpoint. Review screenshots and behavior. Real authentication, Supabase, database migrations, QR simulation and live attendance remain unstarted.

## Phase 1C.3 stop point - 2026-12-06

Review the interactive development-only classroom simulation at /preview/teacher/attendance and /preview/student/scan, plus updated role dashboards and reports. Stop here. Phase 1D, real authentication, Supabase, migrations, camera access and secure QR processing require a separate milestone. Earlier stop points are historical.
