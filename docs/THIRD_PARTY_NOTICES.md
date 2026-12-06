# Third-party material

The application has no newly assigned project-wide open-source license. These notices cover bundled third-party material only; they do not grant rights to University of Kashmir trademarks.

## Project-local skills

All six installed skills are retained. Existing skill content, authorship, source links and license declarations are preserved. Notices were checked on 2026-12-06; no skills were upgraded.

| Material | Source and license evidence | Retained notice |
|---|---|---|
| frontend-design | Anthropic; bundled LICENSE.txt grants Apache-2.0 terms | [Original license](../.agents/skills/frontend-design/LICENSE.txt) |
| shadcn skill and generated shadcn UI primitives | [shadcn-ui/ui](https://github.com/shadcn-ui/ui), including skills/shadcn; MIT | [Copyright and license](licenses/SHADCN_UI.txt) |
| vercel-react-best-practices | [Vercel Engineering skill](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md); local and upstream frontmatter explicitly declare MIT, author vercel | Existing attribution in skill files plus [MIT terms](licenses/MIT.txt) |
| web-design-guidelines and bundled guideline snapshot | Vercel Labs; [pinned upstream license](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/LICENSE) | [Copyright and license](licenses/WEB_INTERFACE_GUIDELINES.txt) |
| supabase and supabase-postgres-best-practices | [Supabase agent-skills](https://github.com/supabase/agent-skills/blob/main/LICENSE); MIT | [Copyright and license](licenses/SUPABASE_AGENT_SKILLS.txt) |

Vercel agent-skills has no root LICENSE or LICENSE.md at the inspected revision. Its skill's explicit MIT declaration and existing Vercel attribution are preserved; the standard MIT permission/warranty text is included without inventing an upstream copyright year. The other MIT files reproduce the downloaded notices verbatim. frontend-design's supplied Apache license is unchanged.

Dependencies remain represented by package.json/package-lock.json, not vendored node_modules. Their package license notices are distributed with the installed packages. No external brand artwork was added to the dashboard.
