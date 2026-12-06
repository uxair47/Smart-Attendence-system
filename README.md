# DYD Smart Attendance System

**Scope:** Design Your Degree department, University of Kashmir. Demo-only development. Four active semesters; the programme has eight semesters in total. No real student records, production launch or cross-institution platform in this iteration.

Phase 1A and the refined Phase 1B Coordinator dashboard are officially approved, including visual design. This is a local, development-only fictional UI preview, not an authenticated attendance system. The current task is the authorized first local Git snapshot; Phase 1C is not authorized. Teacher/Student dashboards, database/authentication and QR attendance remain out of scope for this checkpoint.

## Run the preview

Use Node 26+ and npm (verified on Node 26.12.1/npm 12.0.2). Dependencies are already installed in this workspace; for a fresh checkout run `npm.cmd ci` with registry access.

```powershell
npm.cmd run dev
```

Open `http://127.0.0.1:3000/preview/coordinator`. No credentials or environment variables are needed. Preview routes deliberately return 404 from a production build.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run test:browser
npm.cmd run build
npm.cmd run test:production
```

Browser tests use installed Google Chrome and save actual screenshots in `artifacts/phase-1/`. Running the dev server separately allows the browser tests to reuse it and avoids the observed Windows auto-server teardown issue. Stop the dev server before building. The production smoke check temporarily uses local port 3101 and stops its server afterwards.

See [current status](docs/CURRENT_STATUS.md), [visual review](docs/PHASE_1_REVIEW.md) and [next checkpoint](docs/NEXT_STEPS.md). Git is now available (2.56.1.windows.2), and this folder is initialized on main for the authorized first commit. No GitHub repository or push is authorized. See [Git preparation](docs/GIT_PREPARATION.md) and [third-party notices](docs/THIRD_PARTY_NOTICES.md).

Current fully rendered screenshots: [desktop](artifacts/phase-1/coordinator-1440-refined-final.png) and [mobile](artifacts/phase-1/coordinator-390-refined-final.png). The current layout prioritizes below-minimum records and uses complete mobile attendance cards. Lint, typecheck, 6 logic tests, 8 browser tests, build and production preview-denial checks passed. Loading/error captures are separate state checks.

## Original starter-pack workflow (historical)
1. Extract the ZIP into a temporary directory. Copy `AGENTS.md`, `.agents/` (pre-installed skills), `docs/`, `data/demo/` and `prompts/` to the root of your existing project after checking for file conflicts. Keep this README as `DYD_PROJECT_README.md` if a repository README already exists. Do not overwrite existing code or environment files blindly.
2. Open the project root in VS Code and start Codex with the same ChatGPT account used for your subscription.
3. Paste `prompts/01_INSPECT_AND_PLAN.md` into a new Codex thread. This is a read-only inspection, not permission to scaffold or replace code.
4. Review its findings; then use the UI-first prompt. Use one phase per thread or milestone. Update `CURRENT_STATUS.md`, `NEXT_STEPS.md` and `DECISIONS.md` after each phase.

## Source of truth
`AGENTS.md` governs agent behavior; `docs/DECISIONS.md` resolves scope and open policies; `docs/REQUIREMENTS.md` defines product behavior; `docs/ATTENDANCE_RULES.md` is the calculation and session authority. The UI specification must not override business rules. If two files conflict, stop and report the conflict instead of improvising. Latest explicit owner decision wins after documentation is updated.

## Documentation map
| File | Purpose |
|---|---|
| PROJECT_CONTEXT.md | Goal, boundaries and existing manual workflow |
| REQUIREMENTS.md | Roles, screens, functional scope and acceptance conditions |
| ARCHITECTURE.md | Simple application, modules and environment |
| DATABASE_SCHEMA.md | Entities, relationships, invariants |
| ATTENDANCE_RULES.md | QR, manual workflow and calculations |
| SECURITY.md | Auth, permissions, QR threats and data safety |
| API_CONTRACTS.md | Logical operations and route proposal |
| UI_SPECIFICATION.md | Premium SaaS visual system and screen states |
| TESTING_PLAN.md | Required checks and demo acceptance |
| DECISIONS.md | Confirmed, working decisions and open points |
| CURRENT_STATUS.md | Honest current state |
| NEXT_STEPS.md | Ordered implementation milestones |
| SKILLS.md | Pre-installed agent skills and when to use each |
| DESIGN_QUALITY.md | Anti-generic-UI checklist and screenshot self-critique loop |

The synthetic fixture (`data/demo/fixture.json`) uses semester labels 1–4 solely as placeholders because the actual four active semester numbers were not supplied. Configure them later without changing the academic model. All sample people, schedules and subject offerings are fictional demo records. The fixture is not a SQL dump; an eventual seed script must map its keys to actual database IDs and create demo auth accounts safely.
