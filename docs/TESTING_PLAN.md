# Testing and acceptance

## Test levels
Use existing test tools when present; otherwise propose Vitest for logic and Playwright for browser flows after repository inspection. Database tests exercise real RLS and transactional functions in isolated dev. Run lint/typecheck/build where available. No live institution testing.

| ID | Test | Expected result |
|---|---|---|
| AUTH-01 | login as each seeded role | correct dashboard, session persists, logout clears access |
| AUTH-02 | wrong role URL/API, inactive profile | denied server-side and RLS |
| AUTH-03 | student reads another student | denied even via direct database/API request |
| AUTH-04 | teacher accesses another offering | denied; coordinator cannot start session |
| ACAD-01 | four active demo semesters | filters show four; eight levels exist, no batch or section |
| ACAD-02 | invalid or duplicate enrollment/meeting | rejected without partial writes |
| ATT-01 | valid eligible QR scan | single Present record, teacher count increments |
| ATT-02 | duplicate / simultaneous scans | same record, no duplicate |
| ATT-03 | wrong roster / expired / tampered QR | reject; no record |
| ATT-04 | scan races with close | serial ordering; no acceptance after close |
| ATT-05 | manual Present/Absent, override | source, actor, reason, audit correct |
| ATT-06 | close then finalize | Pending retained on close, unresolved become Absent only at finalization |
| ATT-07 | concurrent finalize/retry | consistent finalized records, no duplicates |
| ATT-08 | cancelled meeting/session | excluded; no scans |
| COR-01 | request, reject, approve | only approved request changes record; audit; stale request conflict |
| REP-01 | 3/4 and 2/4 | 75% meets and 50% below |
| REP-02 | monthly 8/10 and 2/2 | semester 10/12 = 83.33% |
| REP-03 | zero denominator / pending sessions | neutral no classes; pending excluded |
| REP-04 | month-boundary scan / local dates | grouped by actual local class date |
| REP-05 | roster preserved when enrollment changes | historical eligibility unchanged |
| UI-01 | 320, 390, 768, 1280, 1440 widths | readable, no page overflow; keyboard and focus work |
| UI-02 | camera denied/network fail/empty data | clear state, manual fallback guidance, no false success |
| DATA-01 | seed repeat / reset in dev | deterministic IDs/mappings, no live data touched |

## Demo walkthrough
Coordinator views four semesters and assigns a subject. Teacher logs in and starts a scheduled meeting. Student logs in from another browser/device, scans QR, sees confirmation; teacher sees live count. Try duplicate and expired token. Teacher manually marks a student without a device, closes, reviews, finalizes. Confirm student report recalculates and coordinator can review correction. Verify using two separate browser contexts and real DB, not fixture-only screens. Camera requires secure context (localhost or HTTPS); for a phone on LAN use approved HTTPS dev access or test with a browser camera/decoder test harness. Do not call a fixture interaction a real scan.

## Phase gates
UI approval = visual screens and state review. Integration approval = actual auth, RLS, scan, finalization and report tests pass. Demo complete = walkthrough repeatable on isolated dev with synthetic data and documented startup/reset. Record failing cases and limitations; no production-ready claim.
