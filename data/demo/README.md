# Synthetic fixture

All records fictional. This fixture is for design preview and eventual seed mapping, not a production import. No passwords or real student data. It contains eight semester levels, four active placeholder levels (1–4), one demo term, one coordinator, four teachers, 24 students (six per active semester), eight subject offerings, eight timetable entries, 48 meetings (32 finalized, eight cancelled, eight scheduled), 32 attendance sessions and 192 finalized attendance records.

Reference date 2026-11-10 is fixed for deterministic UI previews; don't treat it as today's real date. For live integrated demos create a new scheduled meeting on the actual local date via coordinator or a documented dev-only helper; never silently shift historical data. Fixture `started_by`/`marked_by` are logical teacher/student keys; seed maps them to actual profile/teacher IDs per schema, creates auth accounts using developer-supplied local password, and maps all foreign keys. Seed script not yet implemented. Seed must be idempotent or explicitly require a dev reset and must guard against remote/prod URLs.

## Expected checks
- Offering `off-1-1` / student `s1-01`: 4/4 = 100%.
- `off-1-1` / `s1-02`: 3/4 = 75%, meets minimum; September 2/2 and October 1/2.
- `off-1-1` / `s1-03`: 2/4 = 50%, below minimum; September 2/2 and October 0/2.
- Cancelled and scheduled meetings never count. November has no finalized meetings, so November report is No classes.
- Correction queue and audit event history start empty; generate actual audited events during live demo. Seed records represent historical demo data, not observed scans.

Subject names Data and Excel and Critical Thinking are illustrative examples from the discussion; other titles are synthetic. Semester placement, teacher names, room labels and schedule are not verified university facts.
