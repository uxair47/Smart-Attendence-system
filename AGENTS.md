# Repository instructions — DYD Smart Attendance System

## Scope and source files
- Build only a single departmental web application for the University of Kashmir DYD programme. The programme has eight numbered semesters; configure four active semesters for the demo. No batch, section, multi-tenant abstraction or commercial features.
- Read `docs/PROJECT_CONTEXT.md`, `docs/REQUIREMENTS.md`, `docs/DECISIONS.md`, `docs/CURRENT_STATUS.md` and `docs/NEXT_STEPS.md` before proposing changes. For a relevant module read its detailed document too.
- Treat the demo dataset as fictional. Do not use real students, credentials or live institutional data.
- If a requirement is ambiguous, state the ambiguity. Use only the documented demo policy for reversible behavior. Do not invent official university policy.

## Workflow
- Inspect the existing repository before creating files, changing frameworks or installing dependencies. Preserve useful existing code. Report conflicting architecture or old documentation; do not silently delete files.
- Work one approved milestone at a time. Start with a polished UI prototype and then connect real database/authentication. Do not claim fixture previews are authenticated or production-ready.
- Keep changes small and reviewable. Use existing package manager and lockfile. Avoid unnecessary libraries and architectural abstractions. Do not commit, push, deploy or migrate a remote database without owner approval.
- Before finishing, run applicable lint, typecheck and tests. Report exact commands and failures honestly; do not claim tests you did not run.
- Update status, next steps and decision log when behavior or milestone progress changes. Include changed files and a short manual verification guide.

## Implementation guardrails
- Working stack: Next.js App Router + TypeScript, Tailwind CSS + shadcn/ui, Route Handlers, Supabase Auth + PostgreSQL + RLS. Use supported compatible versions; inspect the repo first. Vercel deployment is not part of the current demo milestone.
- Single app, role-specific dashboards. Authorization on server AND database. Never rely on hidden UI controls. Teachers only manage their assigned offerings; students only their own records. Coordinator cannot start ordinary attendance sessions.
- QR scans require an authenticated student, an active session, eligible roster, valid unexpired token and uniqueness. Manual marking and teacher review must exist. Closing stops scans; finalization records absences. Preserve audit history.
- Attendance is subject-wise, based on finalized eligible sessions. Never average monthly percentages. No classes = no percentage; green >=75%, red <75%. Historical corrections must be auditable.
- Keep service credentials on server only. Never expose or commit secrets. Use environment examples with empty placeholders. Keep dev-only fixture mode isolated; never silently substitute demo data for backend errors.
- UI must follow `docs/UI_SPECIFICATION.md`: premium SaaS, strong typography, restrained palette, responsive navigation, clear accessible states. Avoid generic template clutter.

## Skills and design quality
- Skills are already installed in `.agents/skills/` (see `docs/SKILLS.md`); use them without installing anything. Project documents always win over a skill.
- For any UI work, follow `docs/DESIGN_QUALITY.md` in addition to `docs/UI_SPECIFICATION.md`, including the screenshot self-critique loop and a web-design-guidelines audit before stopping.
- Before Supabase, migration, RLS or auth work, read the supabase and supabase-postgres-best-practices skills.

## Communication
Write code and technical notes in English. Explain decisions in concise plain English; user-facing guidance may be Roman Hinglish. Do not extend scope without explicit approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
