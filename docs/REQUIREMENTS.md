# Functional requirements

## FR-01 Accounts and access
Demo accounts are pre-created using a safe local seed process; no public signup. Student UI uses enrollment number and password; staff use email and password. Role is assigned by trusted backend data, never selected as an authorization mechanism at login. Logout and session expiry are supported. A dev-only visual preview may use a fixture role switcher, clearly labelled and inaccessible in the real authenticated app. Password recovery for real users is not in the demo scope.

## FR-02 Coordinator
- Overview: four active semesters, students, teachers, scheduled classes and attendance summaries, with semester/subject filters and below-75% list.
- Students: list, search, filter, add/edit/deactivate demo profiles, assign semester and subjects. Do not hard-delete attendance history.
- Teachers: list, add/edit/deactivate demo profiles; assign teacher to each course offering.
- Academics: view all eight numbered semester levels, configure four active in the current term; manage subject catalogue, offerings, enrollment and timetable.
- Reports: department-wide subject-wise monthly and semester summaries; CSV export of current filtered report is a proposed demo convenience, not a blocker.
- Correction queue and read-only audit logs: approve/reject exceptional post-finalization changes with a reason. No ordinary start-attendance permission.

## FR-03 Teacher
- Profile, today's timetable and assigned subjects. Filter assigned offerings by semester. Cannot access another teacher's attendance or start their session.
- Start a session for an assigned scheduled class meeting; display time-limited QR and live roster with counts and search. Manual Present/Absent marking before finalization, with reason for overrides.
- Close scans, review unmarked students, confirm finalization. Pending is not absent until finalization. Show previous sessions, monthly and semester subject reports; request post-finalization correction with reason.

## FR-04 Student
- Enrollment-number login. Home: personal attendance, subject cards with attended/eligible counts, green >=75% and red <75%; no classes shown as a neutral dash.
- QR scan screen, camera permission guidance, clear success/duplicate/expired/closed/not eligible feedback. Retry on recoverable network error; no offline success claims. If unable to scan, ask teacher for manual marking.
- Personal history, month/semester filters, subject detail and in-app warning. Cannot browse other students or change attendance. Disputes go to teacher for this demo; no separate student request workflow.

## FR-05 Academic scheduling
Recurring timetable entries describe schedule. Class meetings are actual occurrences; one attendance session per meeting. A session is assigned to the actual offering, not merely a subject name. Cancelled meetings never count. In the demo, coordinator creates/reschedules meetings before a session starts; changes after finalization are not a normal action.

## FR-06 Reports
Only finalized eligible class meetings count. Use one calculation function/query for all screens. Monthly grouping uses Asia/Kolkata local class date, not scan date. Semester report uses term/semester offering totals. Show exact counts, percentage to at most two decimals, warning based on unrounded ratio; no-data state for zero denominator. See ATTENDANCE_RULES.md.

## FR-07 UX and nonfunctional requirements
Mobile-first student scanning; desktop-first but responsive staff dashboards. Accessible labels, keyboard navigation, strong contrast and clear loading, empty and failure states. Use consistent components and realistic fixtures. All permission checks server-side and with RLS. No production claims. See UI_SPECIFICATION.md and TESTING_PLAN.md.
