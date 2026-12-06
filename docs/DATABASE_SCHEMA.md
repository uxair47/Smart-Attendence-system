# Database schema — logical design

This is an implementation contract, not executed DDL. Use UUID primary keys, timestamptz for server events, date for local academic dates, and foreign keys. Migrations and RLS must be reviewed together. Fixture string keys map to database UUIDs. Preserve one current academic term plus history; do not add batch or section tables.

| Table | Main fields and constraints |
|---|---|
| profiles | id references auth.users, role enum coordinator/teacher/student, display_name, is_active |
| students | id, profile_id unique, enrollment_number unique normalized |
| teachers | id, profile_id unique, faculty_code unique |
| semesters | number primary key, 1..8 |
| academic_terms | id, label, starts_on, ends_on, is_current; at most one current |
| active_semesters | term_id, semester_number, composite unique |
| student_term_enrollments | student_id, term_id, semester_number; unique student+term |
| subjects | id, code unique, title |
| course_offerings | id, subject_id, term_id, semester_number; unique subject+term+semester |
| teacher_assignments | offering_id primary key, teacher_id; one assigned teacher for demo |
| student_subject_enrollments | offering_id, student_id, effective_from, effective_until nullable; one current membership per student/offering, no overlapping intervals |
| timetable_entries | id, offering_id, weekday ISO 1..7, start_time, end_time, room |
| class_meetings | id, offering_id, timetable_entry_id nullable, class_date, start_time, end_time, state scheduled/cancelled; unique offering+date+start |
| attendance_sessions | id, meeting_id unique, started_by, state active/closed/finalized/cancelled, opened_at, closed_at, finalized_at |
| session_rosters | session_id, student_id; composite primary key; snapshot eligible enrollment at class start |
| attendance_records | session_id, student_id, status present/absent, source qr/manual/finalization, recorded_at, marked_by_profile_id; composite primary key and composite FK to session_rosters |
| correction_requests | id, session_id, student_id, requested_by, old_status, proposed_status, reason, state pending/approved/rejected, decided_by, decided_at, decision_reason |
| audit_logs | id, actor_profile_id, entity_type, entity_id, action, old_values, new_values, reason, occurred_at |

## Relationships
```mermaid
erDiagram
  ACADEMIC_TERMS ||--o{ COURSE_OFFERINGS : contains
  SUBJECTS ||--o{ COURSE_OFFERINGS : instantiated_as
  SEMESTERS ||--o{ COURSE_OFFERINGS : categorizes
  STUDENTS ||--o{ STUDENT_SUBJECT_ENROLLMENTS : joins
  COURSE_OFFERINGS ||--o{ STUDENT_SUBJECT_ENROLLMENTS : enrolls
  TEACHERS ||--o{ TEACHER_ASSIGNMENTS : teaches
  COURSE_OFFERINGS ||--|| TEACHER_ASSIGNMENTS : assigned
  COURSE_OFFERINGS ||--o{ CLASS_MEETINGS : schedules
  CLASS_MEETINGS ||--o| ATTENDANCE_SESSIONS : opens
  ATTENDANCE_SESSIONS ||--o{ SESSION_ROSTERS : snapshots
  SESSION_ROSTERS ||--o| ATTENDANCE_RECORDS : receives
```

## Required invariants
- Term dates valid; active semesters exactly four for current demo (fixture config, not a global hard-coded DB count). Offering term/semester must be active when created. Student term enrollment and subject offering must agree on term/semester for demo.
- One session per actual meeting. No start for cancelled meeting. Starting transaction checks assigned teacher, active account, valid meeting and creates immutable roster of eligible students as of class date. No editing finalized rosters in demo.
- Missing record = Pending in active/closed state; records finalized for every roster member. Never persist Pending as an official result. QR writes insert only; cannot overwrite manual record. Manual edits and correction approvals audit atomically. Finalization locks session, fills missing absent records and changes state in same transaction.
- Attendance scans, close and finalize serialize on the session row. Unique constraints prevent double records. Recheck state inside transaction. Correction approval locks record and request, verifies original status still current, applies approved change and audit in same transaction.
- No cascade delete of finalized history. Deactivate accounts and keep records. Active account and current teacher assignment checked on every operation; finalized data still remains accessible to authorized reporting roles.
- Index offering/term/semester filters, teacher assignment, enrollment lookup, meeting date and attendance records by student. Build reports from finalized roster/records; do not store independently editable percentages.

QR challenge may be a signed short-lived token with session ID, expiry, nonce and purpose/audience; secret server-only. No QR token table required for this approach. See SECURITY.md.
