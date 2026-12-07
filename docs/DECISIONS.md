# Decision log — current authority

Status meanings: CONFIRMED = owner explicitly set; WORKING = implementation default based on discussion, reversible; OPEN = not supplied/needs owner review only when it becomes material. This replaces conflicting earlier expansive plans.

| ID | Status | Decision |
|---|---|---|
| D01 | CONFIRMED | Scope only University of Kashmir DYD department; no institution-wide or multi-institution roadmap in this build. |
| D02 | CONFIRMED | Eight total semester levels; four currently active; no sections or separate batch entity. |
| D03 | CONFIRMED | Synthetic demo data first; no real student data. |
| D04 | CONFIRMED | Coordinator, Teacher, Student; assigned professor only starts their ordinary sessions. |
| D05 | CONFIRMED | QR primary + teacher manual fallback; closing stops scans; teacher review before finalization; corrections audited. |
| D06 | CONFIRMED | Subject-wise monthly/semester attendance, 75% inclusive, green/red status; use actual counts, not average percentages. |
| D07 | CONFIRMED | Premium attractive SaaS-style UI/UX is a primary objective; Codex instead of Claude Code. |
| D08 | WORKING | Next.js/TypeScript, Tailwind/shadcn, Next.js API routes, Supabase Auth/PostgreSQL/RLS; no separate FastAPI/Python backend. Owner accepted overall previous approach; inspect repo before changing stack. |
| D09 | WORKING | Local isolated demo first; fixture preview for visual review; real auth/DB integration afterwards. No deployment now. |
| D10 | WORKING | Use demo semesters 1–4, 24 fictional students, four fictional teachers, two synthetic offerings per semester; actual numbers/dates unknown. |
| D11 | WORKING | Coordinator approves post-finalization corrections; student disputes go via teacher. |
| D12 | WORKING | 30-second rotating QR token; teacher-controlled session duration. Binary Present/Absent; cancelled excluded; no leave/late policy modeled. |
| D13 | WORKING | Student login enrollment ID mapped to synthetic internal email; staff email; no public signup or real recovery workflow. |
| D14 | WORKING | Palette and UI layout in UI_SPECIFICATION.md are initial design proposal, subject to owner review. |
| D15 | OPEN | Official four active semester numbers, actual subjects, dates, enrollment and timetable. Not required for fictional demo. |
| D16 | OPEN | Existing code, installed versions, OS/Docker/Supabase setup and repository condition. Inspect first. |
| D17 | OPEN | Real academic policy details (leave, late arrivals, substitutes, correction windows) deliberately not resolved as official policy. Demo uses explicit reversible defaults. |
| D18 | CONFIRMED | 2026-12-06: Owner approved Phase 1A foundation and Phase 1B Coordinator overview only. Stop after tested, screenshot-reviewed Phase 1B for visual approval before building other dashboards. This narrows the execution scope of prompt 02. |
| D19 | CONFIRMED | 2026-12-06: Check Git before application modifications and report setup steps if unavailable; verify Node dependency compatibility before installation; use project-local frontend-design, shadcn and vercel-react-best-practices, then web-design-guidelines for review. Save actual screenshots under artifacts/phase-1/. |
| D20 | WORKING | 2026-12-06: Use npm for this fresh project. Registry access was restored through approved network escalation; exact dependencies are now pinned in package.json/package-lock.json. Node 26.12.1/npm 12.0.2 verified. Preserve supplied files. |
| D21 | WORKING | 2026-12-06: Coordinator preview uses the fixture reference date 2026-11-10 and defaults to the term report. Count distinct below-threshold students for the KPI (8 initially), separately from student-subject table rows (16). November remains a genuine No classes state. Derived meeting status must consider attendance_sessions, since meeting.state does not encode finalization. |
| D22 | WORKING | 2026-12-06: Phase 1 preview lives at /preview/coordinator, requires NODE_ENV=development on the server, and returns 404 in production before importing fixture data. No auth simulation or fallback from backend errors. Loading/error query harnesses are development-only visual review tools. |
| D23 | WORKING | 2026-12-06: Use standard shadcn Radix primitives with project colors, system Segoe UI/fallback typography, a CSS count-based subject chart and URL-synchronized filters. No charting/font library needed. Disabled navigation communicates unimplemented scope. |
| D24 | WORKING | 2026-12-06: Next 16.5.0's eslint-config-next dependencies reject ESLint 10 while ESLint 9 is deprecated. Use supported direct @next/eslint-plugin-next, typescript-eslint and React Hooks rules with ESLint 10; axe and manual guideline review cover UI accessibility. Pin TypeScript 5.9.3 within supported lint parser range. |
| D25 | WORKING | 2026-12-06: Enrollment/teacher KPIs follow selected offerings; active semesters remains the term-wide 4 of 8. Report period changes only attendance totals, not upcoming scheduling or enrollment. Subject bars aggregate present/eligible student attendance counts, not an official overall student percentage. |
| D26 | CONFIRMED | 2026-12-06: Phase 1A is owner-approved; Phase 1B functionality is provisionally accepted but visual design is not approved. Refine the existing Coordinator dashboard only; stop for visual approval. No Teacher/Student dashboards, authentication, Supabase integration or Phase 2. |
| D27 | WORKING | 2026-12-06: Owner-requested compact layout supersedes the initial UI_SPECIFICATION sidebar width: use 196px desktop sidebar, 52px header, compact toolbar/four-metric strip, primary below-minimum records and secondary insights/agenda. Phones use attendance articles rather than horizontal table scrolling. Preserve off-white/ink/indigo palette, fixture data and all attendance rules. |
| D28 | WORKING | 2026-12-06 recheck: Git 2.56.1.windows.2 is now available, but this directory has no Git repository. Approved npm registry ping succeeded. No new dependency installation, repository initialization, commit or push in the visual refinement. Earlier Git-absence entries are historical. |
| D29 | WORKING | 2026-12-06: Build filter URL mutations from window.location.search because native history changes synchronously while Next.js useSearchParams rendering can lag a transition. This prevents rapid filter actions from restoring stale search values; report semantics are unchanged. |

| D30 | CONFIRMED | 2026-12-06: Owner officially approved Phase 1A and the refined Phase 1B Coordinator dashboard, including visual design; supersedes D26 approval-pending status. |
| D31 | CONFIRMED | 2026-12-06: Owner authorized local Git initialization on main, ignore/secret/license review and first commit named "Complete Phase 1A and 1B - Approved Coordinator dashboard". Ask for missing author identity. Do not create a GitHub repository, push or start Phase 1C. |

Do not extend scope or silently change a confirmed rule. Update this table with date and rationale for decisions made during development.

| D32 | CONFIRMED | 2026-12-06: Owner approved Phase 1C.1 Teacher and Student dashboards only after Phase 1A/B approval and GitHub upload. Preserve Coordinator; no commit/push, authentication, Supabase, login, report or QR simulation work. |
| D33 | WORKING | 2026-12-06: Fixed synthetic Teacher 01 and Student 1-03 are preview identities. Student period links use the shared finalized-session calculation. Start attendance and Scan QR remain disabled and labelled for later checkpoints. |

| D34 | CONFIRMED | 2026-12-06: Owner approved Phase 1C.2 login interface and role-scoped reports only. Preserve existing dashboards and fixtures; no real authentication, Supabase, migrations, QR simulation, commit or push. |
| D35 | WORKING | 2026-12-06: Login preview validates local input but cannot create a session; explicit demo links open role previews. Reports use fixed synthetic identities and URL filters, with the existing finalized-session calculation and neutral no-class status. |
| D36 | WORKING | 2026-12-06 Phase 1C.3: One fixed scheduled class shared by Teacher 01 and Student 1-03 uses versioned browser localStorage for development-only interaction. Teacher manual marks and simulated scans update one local session across tabs in a browser profile. Pending becomes Absent only on explicit finalization; reports add only the finalized class to fixture counts. Reset clears simulation without changing historical fixtures. The rotating QR is illustrative; failure controls are demonstrations. This is reversible demo behavior, not production verification or university policy. |
| D37 | WORKING | 2026-12-06 Phase 1C.3: Manual marks in the local prototype require a reason and append a visible local change history. This supports review of manual overrides without implying persistent, tamper-resistant production audit logging. |
| D38 | WORKING | 2026-12-07 Phase 1D: `/` opens the existing development-only `/preview/login` as the single review entry. Every role screen links back to workspace selection; all three roles retain the same fictional identities and shared browser-local simulation. The approved visual system and fixture history are unchanged. |

## 2026-12-07 — Shared workspace and demo entry

Use one role-aware shell across dashboards, reports, classroom and scanner, with one workspace switch in the header. Put fictional role entry before sign-in validation. Use the existing subject calculations for bars, retain explicit statuses and counts, and use a native period selector on phones. Show the featured teaching session once and group the department agenda beneath the table and chart. The redesign brief authorizes visual work across the frontend. Backend milestones remain separately gated.
