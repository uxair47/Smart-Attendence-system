# Phase 1D manual frontend review

This is a fictional, development-only frontend prototype. No account is authenticated and the QR pattern is illustrative.

## Start and open

From the repository root, run `npm.cmd install` only if dependencies are missing, then `npm.cmd run dev`. Open **http://127.0.0.1:3000/preview/login**. The root URL redirects there in development. Use the three workspace links on that screen to switch roles. Every preview screen has a **Switch workspace** link; on narrow Coordinator layouts it is also in the navigation drawer. Use the same browser profile for Teacher and Student so their local simulation state is shared.

## Available screens

| Screen | Route |
|---|---|
| Demo entry and sign-in form preview | `/preview/login` |
| Coordinator overview | `/preview/coordinator` |
| Coordinator reports | `/preview/reports/coordinator` |
| Teacher overview | `/preview/teacher` |
| Teacher class attendance | `/preview/teacher/attendance` |
| Teacher reports | `/preview/reports/teacher` |
| Student overview | `/preview/student` |
| Student simulated scanner | `/preview/student/scan` |
| Student reports | `/preview/reports/student` |

## Complete attendance simulation

1. On the entry screen, try the sign-in form if desired. It validates the input shape and explicitly says sign-in is not connected. Use **Teacher** to open the fictional Teacher 01 workspace.
2. Select **Start attendance** on the Teacher overview, then **Start simulated attendance** on the class screen. The selected scheduled class is Data and Excel, Semester 1, on 10 November 2026.
3. Use **Switch workspace** to open Student, then **Scan QR** and **Simulate QR scan**. The fictional Student 1-03 is marked Present. Repeating it shows Already marked. The other outcome buttons are labelled demonstrations and never record attendance.
4. Return to Teacher class attendance. Confirm the Present count changed. Search for `DEMO-S1-04`. Try **Absent** without a reason to see validation; then enter `QR unavailable in class` and mark Absent. Check the visible manual change history.
5. Clear search and select **Close and review**. Student scans now show Session closed. Select **Review finalization**, inspect the Pending count, then **Finalize attendance**. Remaining Pending students become Absent only at this step.
6. Open November (`period=2026-11`) in Student and Teacher reports. Student 1-03 shows 1 / 1 and 100% for Data and Excel; Teacher and Coordinator reports include the finalized simulated class. The full-term subject counts also update from their historical fixture baseline.
7. Return to Teacher class attendance and select **Reset simulation**, then accept the confirmation. Reload November reports: the local simulated class is removed and historical fixture records remain.

## Responsive preview

Use Chrome DevTools device toolbar (`Ctrl+Shift+M`) and set widths to 1440, 768, 390 and 320 pixels. Check the Coordinator navigation drawer below desktop width, the Student bottom navigation, report cards and roster controls. Browser automation checks these widths for page-wide overflow. Current running-app captures for every route at desktop and mobile are `artifacts/phase-1/phase-1d-*-{1440,390}-final.png`.

## Deferred functionality and limits

The sign-in form does not create a session; role links are a design preview. Coordinator Students, Teachers, Academics, Timetable, Corrections and Audit entries are visibly unavailable. Teacher historical session detail is labelled for later work. The QR pattern is not scannable, no camera opens, and no production token or roster verification occurs. Simulation state lives in versioned browser localStorage and syncs only within the same browser profile; it does not cross devices or private browsing contexts. The manual history is local and is not a secure audit log. No real login, database, authorization, correction approval, CSV export or deployment exists in Phase 1D. Preview routes return 404 in the production build.

## Visual and interaction audit

The approved off-white, ink and indigo design was retained. Screenshots at 1440px and 390px were reviewed across the entry, three dashboards, live attendance, scanner and reports. The five generic-looking risks checked per screen were equal-weight cards, weak primary action, decorative copy, repetitive status treatment and oversized empty space. No broad redesign was warranted; the entry now states its purpose and links to each workspace, while the session and scanner continue to label their simulation boundaries. The three layout risks checked per screen were page overflow, clipped controls and mobile navigation. The route sweep at 1440, 768, 390 and 320px found no page-wide overflow after the mobile return-link fix. Rechecked the entry screenshots after the copy/navigation changes; the final appearance remained consistent with the approved palette and typography.

The bundled Web Interface Guidelines audit found no unresolved issue in the changed components:

```text
src/components/roles/login.tsx:34 - pass: semantic role links and a labelled preview entry.
src/components/coordinator/shell.tsx:58 - pass: mobile-visible return link.
src/components/roles/attendance-prototype.tsx:66 - pass: scan action is labelled simulation; result uses a status region.
src/app/globals.css:44 - pass: visible keyboard focus; reduced motion rules remain.
```

Axe reported zero violations on the entry at 1440px and 390px. Physical-device, Safari, Firefox and screen-reader review are still open for owner review.
