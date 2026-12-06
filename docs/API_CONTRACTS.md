# Proposed API and service contracts

Use typed service functions; Route Handlers are the HTTP boundary for interactive client mutations. Server components can call the same authorized services directly for reads. Adapt paths to existing repo after inspection; do not create redundant routes just to satisfy this list. All times generated server-side. Input validation (e.g. Zod) and authorization on every operation. Do not accept actor or role from request body.

| Operation | Proposed method/path | Payload / result |
|---|---|---|
| Login | POST /api/auth/login | identifier, password -> authenticated session, role-safe redirect |
| Current user | GET /api/me | own profile, authorized role |
| Academic lists | GET /api/academics/:resource | term/semester/search filters -> role-filtered rows |
| Academic create/update | POST/PATCH /api/academics/:resource | validated coordinator inputs; no hard deletes |
| Timetable | GET /api/timetable | authorized upcoming meetings |
| Start | POST /api/attendance/sessions | meetingId -> sessionId, state, roster counts |
| QR | GET /api/attendance/sessions/:id/qr | current token, expiresAt; teacher only, no-store |
| Roster | GET /api/attendance/sessions/:id | authorized teacher roster and counts |
| Scan | POST /api/attendance/scan | token -> own attendance outcome and timestamp |
| Manual mark | POST /api/attendance/sessions/:id/manual | studentId, status, reason -> record |
| Close | POST /api/attendance/sessions/:id/close | state closed |
| Finalize | POST /api/attendance/sessions/:id/finalize | explicit confirmation -> finalized totals |
| Cancel | POST /api/attendance/sessions/:id/cancel | reason -> cancelled state |
| Correction request | POST /api/corrections | sessionId, studentId, proposedStatus, reason |
| Decide correction | POST /api/corrections/:id/decision | approve/reject, reason |
| Reports | GET /api/reports | termId, semester, offeringId, optional YYYY-MM -> counts, ratio and state |
| Audit | GET /api/audit | coordinator, filter/pagination |

Academic resources allowed: students, teachers, subjects, offerings, assignments, enrollments, timetable, meetings and active semesters. Use explicit allowlist or dedicated routes. Profile activation is distinct from auth account creation; create auth accounts only via controlled dev seed/admin flow, not arbitrary public profile payloads.

## Response conventions
Successful reads return typed data. Failed requests return `{ "error": { "code": "...", "message": "..." } }` with no stack trace. 400 invalid input, 401 no session, 403 forbidden, 404 missing accessible resource, 409 invalid transition/conflicting correction, 410 expired token or closed scan window, 429 rate limited, 500 generic failure. Existing attendance scan returns 200 with outcome `ALREADY_MARKED` and existing own status; do not overwrite it. Successful scan returns `MARKED_PRESENT`. QR scan errors must distinguish expired/closed/not eligible without revealing other users. Repeated close/finalize requests may return existing state if same authorized operation is already complete; never create extra records. Never expose unrelated roster details in student responses.

## Report shape
`{ offeringId, subjectTitle, present, eligible, percentage: number | null, meetsMinimum: boolean | null, period }`. Teacher/Coordinator student-level view additionally contains authorized student ID/name. All report queries share ATTENDANCE_RULES.md semantics. No independently editable percentages.
