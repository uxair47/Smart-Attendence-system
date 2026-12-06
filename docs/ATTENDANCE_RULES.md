# Attendance workflow and rules

## Lifecycle
Scheduled meeting -> active session -> closed/review -> finalized. Cancelled meetings or cancelled sessions are excluded. A teacher may cancel an unfinalized session with reason only if the class did not occur; audit it and mark the meeting cancelled in the same operation. Finalized sessions are not reopened or cancelled in demo; exceptional attendance-record changes require approval.

1. Assigned teacher selects a meeting (scheduled date, subject, time). Server checks account and assignment, no prior session and meeting not cancelled; creates session and roster atomically.
2. Teacher screen displays a server-generated QR challenge. Proposed demo rotation/expiry: 30 seconds; no fixed overall session timeout required. Teacher controls closing. Old tokens expire by server clock, not phone clock.
3. Student signs in and scans. Server checks identity, active account, session state, token signature/expiry/purpose, roster membership and uniqueness inside transactional operation. Valid scan marks Present. An existing record is returned as already marked; QR never overwrites a teacher's manual mark.
4. Teacher sees live counts (Present, Absent, Pending) and may manually mark any roster student Present or Absent with a reason for overrides. First manual mark records source/actor/time; changes audit old/new values. Student without phone can be marked manually.
5. Close: new QR requests rejected. Teacher reviews Pending and existing records, makes necessary manual changes. Finalize only after explicit confirmation; fill remaining Pending as Absent in one transaction. Finalized report updates immediately.
6. After finalization: assigned teacher requests correction with reason; coordinator approves/rejects; approval applies only if original status still matches, records actor/time/old/new/reason. Reports recompute. No silent edits.

## Calculations
For each student and offering, count finalized non-cancelled sessions whose roster contains the student. Numerator = those records with Present. Denominator = those eligible finalized sessions. Monthly period = local class date in Asia/Kolkata; semester = all eligible finalized sessions for the offering in its term. Show attended / total and percentage. 75% inclusive meets minimum. Use integer comparison `4 * present >= 3 * total` before rounding. No classes = dash / No classes; never 0% for zero denominator. Active and closed sessions do not enter official totals.

Example: September 8/10 and October 2/2 gives semester 10/12 = 83.33%, not average of 80% and 100%. 3/4 = 75% green; 2/4 = 50% red.

A class is one official meeting, even if it occupies consecutive periods as one meeting. Demo policy: binary Present/Absent only. Late arrivals and medical leave not modeled separately; teacher makes manual binary decision during review. No official interpretation of leave or lateness is implied. Reschedule unstarted meetings only. Missing sessions show as scheduled/unrecorded, never automatically absent. No official correction deadline in demo.

## QR limitations
A valid QR proves access to the token, not physical presence. Short expiry, signed challenge, authenticated identity, live review and duplicate constraints reduce abuse; a promptly shared screenshot can still work. Do not claim proxy-proof attendance. No GPS, biometric or Bluetooth requirements in this demo.
