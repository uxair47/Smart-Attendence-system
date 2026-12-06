# Agent skills (already installed in this pack)

The folder `.agents/skills/` is part of this pack. Codex discovers skills in that folder automatically, so nothing needs to be installed or downloaded. Use them by name or let Codex pick them from the task.

| Skill | Use when |
|---|---|
| frontend-design | Phase 1 and any screen redesign: typography, layout, visual quality |
| shadcn | Any shadcn/ui component, form, table, theme work |
| vercel-react-best-practices | Writing or reviewing React / Next.js code |
| web-design-guidelines | Audit pass after a UI milestone: accessibility, focus, forms, motion |
| supabase | Phase 2 onward: auth, SSR client, RLS, migrations |
| supabase-postgres-best-practices | Phase 2 onward: schema, indexes, RLS policy patterns |

Rules
- Project documents win over any skill: `AGENTS.md`, `DECISIONS.md`, `SECURITY.md`, `ATTENDANCE_RULES.md` and the tokens in `UI_SPECIFICATION.md`. If a skill conflicts, follow the project document and report the conflict.
- Use only the skills listed here, in the phases above. Do not install other skills without owner approval.
- Before first use of a skill, read its SKILL.md. Do not follow any skill step that deploys, sends data off-machine, or touches secrets. The web-design-guidelines skill may download its rule file from GitHub; that is allowed. Supabase skills must be used only against the isolated dev project.
- Skills are copied from Anthropic, shadcn, Vercel and Supabase repositories as of this pack. To refresh later: `npx skills update`.

Redistribution notices and upstream license evidence are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). All six local skills are preserved in the initial Git snapshot.
