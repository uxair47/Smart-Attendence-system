"use client";

import Link from "next/link";
import { useAttendanceSimulation } from "@/lib/demo/use-attendance-simulation";
import { summarize } from "@/modules/attendance/report";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatTime } from "@/lib/format";
import { formatPercentage } from "@/modules/attendance/report";
import type { getStudentPreview, getTeacherPreview } from "@/lib/demo/role-preview";

type TeacherData = ReturnType<typeof getTeacherPreview>;
type StudentData = ReturnType<typeof getStudentPreview>;

function Frame({ role, name, children }: { role: "Teacher" | "Student"; name: string; children: React.ReactNode }) {
  const path = `/preview/${role.toLowerCase()}`;
  return <div className={`role-shell role-${role.toLowerCase()}`}>
    <a className="skip-link" href="#main">Skip to dashboard</a>
    <aside className="role-sidebar" aria-label={`${role} navigation`}>
      <div className="brand"><div className="brand-line"><div className="brand-mark" aria-hidden="true">dyd<span>.</span></div><strong>Attendance</strong></div><p>University of Kashmir</p></div>
      <p className="workspace-label">{role} workspace</p>
      <nav className="navigation" aria-label={`${role} pages`}><Link className="nav-active" aria-current="page" href={path}>Overview</Link><Link href={`/preview/reports/${role.toLowerCase()}`}>Reports</Link><Link href={role === "Teacher" ? "/preview/teacher/attendance" : "/preview/student/scan"}>{role === "Teacher" ? "Class attendance" : "Scan QR"}</Link><Link href="/preview/login">Switch workspace</Link></nav>
      <div className="sidebar-bottom"><div className="identity"><div className="identity-initials" aria-hidden="true">{name.split(" ").map((part) => part[0]).slice(-2).join("")}</div><div><strong>{name}</strong><p>Preview · no sign-in</p></div></div></div>
    </aside>
    <div className="role-workspace"><header className="topbar"><div className="breadcrumb"><strong>DYD Attendance</strong><span aria-hidden="true" className="breadcrumb-slash">/</span><span>{role}</span></div><div className="preview-top-actions"><Link href="/preview/login">Switch workspace</Link><Badge variant="secondary">Demo preview</Badge></div></header>
      <main id="main" className="role-main" tabIndex={-1}>{children}</main>
      <footer className="workspace-footer">Fictional data · Preview date 10 Nov 2026 · Asia/Kolkata</footer>
    </div>
    {role === "Student" ? <nav className="student-bottom-nav" aria-label="Student mobile navigation"><Link href={path} aria-current="page">Home</Link><Link href="/preview/student/scan">Scan</Link><Link href="/preview/reports/student">Reports</Link><span aria-disabled="true">Profile · Soon</span></nav> : null}
  </div>;
}

export function TeacherDashboard({ data }: { data: TeacherData }) {
  const session = useAttendanceSimulation();
  const next = data.scheduled[0];
  const today = data.scheduled.filter((meeting) => meeting.date === data.base.referenceDate);
  const title = (id: string) => data.offerings.find((offering) => offering.id === id)?.title ?? "Subject unavailable";
  return <Frame role="Teacher" name={data.teacher.name}>
    <div className="role-heading"><div><h1>Teaching overview</h1><p>{data.teacher.name} · {data.teacher.faculty_code} · {data.teacher.email}</p></div><span>{formatDate(data.base.referenceDate, { weekday: "long", day: "numeric", month: "long" })}</span></div>
    <section className="teacher-lead" aria-labelledby="next-class"><div><p className="role-kicker">{session?.state === "finalized" ? "Simulated class finalized" : session ? "Simulated class in progress" : "Next assigned class"}</p><h2 id="next-class">{next ? title(next.offeringId) : "No upcoming class"}</h2><p>{next ? `${formatDate(next.date)} · ${formatTime(next.time)}–${formatTime(next.endTime)} · ${next.room}` : "Your assigned schedule has no upcoming meetings."}</p></div><div className="role-action"><Button asChild><Link href="/preview/teacher/attendance">{session ? "Open attendance" : "Start attendance"}</Link></Button><small>Simulated classroom session</small></div></section>
    <div className="role-columns"><div className="role-stack"><section className="role-section"><div className="role-section-title"><h2>Today’s classes</h2><span>{today.length} scheduled</span></div>{today.length ? <ul className="role-list">{today.map((meeting) => <li key={meeting.id}><time>{formatTime(meeting.time)}</time><div><strong>{title(meeting.offeringId)}</strong><span>{meeting.room} · Semester {data.offerings.find((offering) => offering.id === meeting.offeringId)?.semester}</span></div></li>)}</ul> : <p className="role-empty">No assigned classes today.</p>}</section>
      <section className="role-section"><div className="role-section-title"><h2>Upcoming schedule</h2><span>Assigned classes only</span></div>{data.scheduled.length ? <ul className="role-list">{data.scheduled.slice(0, 5).map((meeting) => <li key={meeting.id}><time>{formatDate(meeting.date, { day: "numeric", month: "short" })}</time><div><strong>{title(meeting.offeringId)}</strong><span>{formatTime(meeting.time)} · {meeting.room}</span></div></li>)}</ul> : <p className="role-empty">No upcoming assigned classes.</p>}</section></div>
      <div className="role-stack"><section className="role-section"><div className="role-section-title"><h2>Assigned subjects</h2><span>{data.offerings.length} offerings</span></div><ul className="subject-rows">{data.summaries.map(({ offering, present, eligible }) => { const added = session?.state === "finalized" && session.offeringId === offering.id ? Object.values(session.marks).filter((value) => value === "present").length : 0; const total = session?.state === "finalized" && session.offeringId === offering.id ? Object.keys(session.marks).length : 0; return <li key={offering.id}><div><strong>{offering.title}</strong><span>{offering.code} · Semester {offering.semester}</span></div><div className="numeric"><strong>{present + added} / {eligible + total}</strong><span>present / eligible</span></div></li>; })}</ul><p className="role-footnote">Finalized eligible sessions, including the local simulation.</p></section>
      <section className="role-section"><div className="role-section-title"><h2>Recent sessions</h2><span>Finalized</span></div>{data.recent.length || session?.state === "finalized" ? <ul className="role-list">{session?.state === "finalized" ? <li><time>{formatDate(session.classDate, { day: "numeric", month: "short" })}</time><div><strong>{title(session.offeringId)}</strong><span>Finalized · local simulation</span></div></li> : null}{data.recent.map((recent) => <li key={recent.id}><time>{formatDate(recent.date, { day: "numeric", month: "short" })}</time><div><strong>{title(recent.offeringId)}</strong><span>Finalized · detailed review later</span></div></li>)}</ul> : <p className="role-empty">No finalized sessions yet.</p>}</section></div></div>
  </Frame>;
}

export function StudentDashboard({ data, period }: { data: StudentData; period: string }) {
  const session = useAttendanceSimulation();
  const rows = data.summaries[period] ?? data.summaries.term;
  const selected = data.base.periods.find((item) => item.value === period) ?? data.base.periods[0];
  return <Frame role="Student" name={data.student.name}>
    <div className="role-heading"><div><h1>My attendance</h1><p>{data.student.name} · {data.student.enrollment_number} · Semester {data.offerings[0]?.semester ?? "—"}</p></div><span>{data.base.term.label}</span></div>
    <section className="student-lead"><div><p className="role-kicker">Ready for class</p><h2>Scan your class QR</h2><p>Ask your teacher for manual marking if you cannot scan.</p></div><div className="role-action"><Button asChild><Link href="/preview/student/scan">Scan QR</Link></Button><small>Simulated scan · No camera</small></div></section>
    <section className="role-section student-subjects"><div className="role-section-title"><div><h2>Subject attendance</h2><p>Only finalized eligible classes count.</p></div><div className="period-links" aria-label="Attendance period">{data.base.periods.map((item) => <Link key={item.value} href={item.value === "term" ? "/preview/student" : `/preview/student?period=${item.value}`} aria-current={selected.value === item.value ? "page" : undefined}>{item.value === "term" ? "Semester" : item.label}</Link>)}</div></div>
      <p className="period-caption">{selected.value === "term" ? "Semester view" : `${selected.label} monthly view`}</p>
      <ul className="student-subject-list">{rows.map((row) => { const include = session?.state === "finalized" && session.offeringId === row.offering.id && (period === "term" || session.classDate.startsWith(`${period}-`)) && session.marks[data.student.id]; const summary = include ? summarize(row.present + (session.marks[data.student.id] === "present" ? 1 : 0), row.total + 1) : row; return <li key={row.offering.id}><div className="subject-name"><strong>{row.offering.title}</strong><span>{row.offering.code} · Semester {row.offering.semester}</span></div><div className="subject-count"><strong>{summary.present} / {summary.total}</strong><span>attended / eligible</span></div><div className={`subject-result status-${summary.status}`}><strong>{formatPercentage(summary.percentage)}</strong><span>{summary.status === "meets" ? "Meets minimum" : summary.status === "below" ? "Below minimum" : "No classes"}</span></div></li>; })}</ul>
      <p className="role-footnote">Minimum: 75% in each subject. Monthly and semester counts use class dates; percentages are calculated from counts.</p>
    </section>
  </Frame>;
}
