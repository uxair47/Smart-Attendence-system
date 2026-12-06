# Application architecture

## Working stack
Next.js App Router + TypeScript; Tailwind CSS and shadcn/ui; Next.js Route Handlers and server modules; Supabase Auth and PostgreSQL with RLS. QR generation and browser decoding via a compatible maintained library selected after inspection. No FastAPI, separate Python backend or microservices. Vercel is a possible host previously discussed, but no deployment is required now.

```mermaid
flowchart TD
  U[Coordinator / Teacher / Student] --> W[Next.js web UI]
  W --> A[Server routes / data access]
  A --> H[Supabase Auth: verified session]
  A --> M[Academic / Attendance / Reports services]
  M --> P[PostgreSQL + RLS]
  P --> M
  M --> W
```

Use one modular app. UI calls typed server operations; server derives identity from verified session and checks ownership/assignment. Use authenticated Supabase clients with user context for ordinary operations; RLS provides defense in depth. A narrowly scoped transactional database function can perform scan/finalize operations; if privileged, explicitly validate actor, roster, state and token and restrict execution. Service-role credentials are reserved for authorized dev/admin operations on server, not ordinary browser actions.

## Suggested directory layout (adapt, do not overwrite repo)
```
src/app/(auth)/login/
src/app/(dashboard)/coordinator/
src/app/(dashboard)/teacher/
src/app/(dashboard)/student/
src/app/api/
src/components/{layout,ui,attendance,reports}/
src/modules/{auth,academics,attendance,reports}/
src/lib/{supabase,validation}/
supabase/migrations/
scripts/seed-demo.ts
tests/
docs/
data/demo/
```

## Development environments
- Phase UI: a typed read-only fixture adapter for screens plus explicitly marked in-memory demo interactions if needed. No claim of secure attendance, no real user data and no fake auth in production code.
- Integrated demo: local Supabase development project (CLI/container prerequisites verified first) or an explicitly approved isolated dev Supabase project. Real auth/RLS and DB transactions. Use environment variables; commit only empty example values.
- Poll teacher live roster initially at a modest interval, and on successful local changes; stop polling after finalization and when screen unmounts. Supabase Realtime optional only if needed. Never leak roster to students.

Prefer a single repository, typed service contracts, schema migrations and one calculation query. No multi-tenant columns or future platform layers. Separate UI preview data source from authenticated data source; never fall back to fixtures after an API failure.
