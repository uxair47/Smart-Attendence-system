# Project context

## Goal
A polished, functional web-based Smart Attendance System for the DYD department at the University of Kashmir. Replace the manual classroom attendance handoff and manual percentage calculations with one system for teachers, students and the coordinator. This iteration is a demo using fictional data, not a production rollout.

## Existing workflow (as described by the owner)
A subject professor asks the class representative to take attendance; attendance details are communicated through WhatsApp, students copy information into registers, and monthly attendance is manually calculated. The proposed system moves the actual recording and review to authorized teachers and gives students a personal view. The CR is not an application role in this scope.

## Academic boundaries
- DYD has eight total semester levels and approximately six-month semesters. Four semesters are currently active; the exact official numbers and dates are not known. Demo labels 1–4 and fictional dates are placeholders.
- No sections or separate batch entity. Use semester level and academic term for historical separation; subject offerings identify actual taught subjects in a term.
- Each subject offering has an assigned teacher and eligible students. Student-to-subject enrollment supports different subjects without assuming all students take the same courses.
- Threshold is 75%, with subject-wise monthly and semester reports.

## Product boundaries
Three roles only: coordinator, teacher, student. Responsive web app, teacher-controlled QR attendance and manual fallback. No native app, university-wide rollout, other institutions, tenant architecture, AI, biometrics, GPS tracking, payments, ERP integration or notification infrastructure. Use in-app attendance warnings only.

## Definition of demo success
Open the application locally, navigate all three attractive dashboards, select one class, start a QR session, scan as an eligible student, observe the teacher's live view, close/review/finalize, and see correct student and teacher reports. Demonstrate invalid scans and a manual correction. Real university policy and production onboarding are deliberately not being finalized now.
