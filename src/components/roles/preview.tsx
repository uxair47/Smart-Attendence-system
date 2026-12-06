import Link from "next/link";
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
      <nav className="navigation" aria-label={`${role} pages`}><Link className="nav-active" aria-current="page" href={path}>Overview</Link><Link href={`/preview/reports/${role.toLowerCase()}`}>Reports</Link><span className="nav-unavailable">{role === "Teacher" ? "Sessions" : "Scan and history"} · Later checkpoint</span></nav>
      <div className="sidebar-bottom"><div className="identity"><div className="identity-initials" aria-hidden="true">{name.split(" ").map((part) => part[0]).slice(-2).join("")}</div><div><strong>{name}</strong><p>Preview · no sign-in</p></div></div></div>
    </aside>
    <div className="role-workspace"><header className="topbar"><div className="breadcrumb"><strong>DYD Attendance</strong><span aria-hidden="true" className="breadcrumb-slash">/</span><span>{role}</span></div><Badge variant="secondary">Demo preview</Badge></header>
      <main id="main" className="role-main" tabIndex={-1}>{children}</main>
      <footer className="workspace-footer">Fictional data · Preview date 10 Nov 2026 · Asia/Kolkata</footer>
    </div>
    {role === "Student" ? <nav className="student-bottom-nav" aria-label="Student mobile navigation"><Link href={path} aria-current="page">Home</Link><span aria-disabled="true">Scan · Soon</span><Link href="/preview/reports/student">Reports</Link><span aria-disabled="true">Profile · Soon</span></nav> : null}
  </div>;
}

export function TeacherDashboard({ data }: { data: TeacherData }) {
  const next = data.scheduled[0];
  const today = data.scheduled.filter((meeting) => meeting.date === data.base.referenceDate);
  const title = (id: string) => data.offerings.find((offering) => offering.id === id)?.title ?? "Subject unavailable";
  return <Frame role="Teacher" name={data.teacher.name}>
    <div className="role-heading"><div><h1>Teaching overview</h1><p>{data.teacher.name} · {data.teacher.faculty_code} · {data.teacher.email}</p></div><span>{formatDate(data.base.referenceDate, { weekday: "long", day: "numeric", month: "long" })}</span></div>
    <section className="teacher-lead" aria-labelledby="next-class"><div><p className="role-kicker">Next assigned class</p><h2 id="next-class">{next ? title(next.offeringId) : "No upcoming class"}</h2><p>{next ? `${formatDate(next.date)} · ${formatTime(next.time)}–${formatTime(next.endTime)} · ${next.room}` : "Your assigned schedule has no upcoming meetings."}</p></div><div className="role-action"><Button disabled aria-label={next ? `Start attendance for ${title(next.offeringId)}; available in a later checkpoint` : "Start attendance; no upcoming class"}>Start attendance</Button><small>Session start arrives in a later checkpoint.</small></div></section>
    <div className="role-columns"><div className="role-stack"><section className="role-section"><div className="role-section-title"><h2>Today’s classes</h2><span>{today.length} scheduled</span></div>{today.length ? <ul className="role-list">{today.map((meeting) => <li key={meeting.id}><time>{formatTime(meeting.time)}</time><div><strong>{title(meeting.offeringId)}</strong><span>{meeting.room} · Semester {data.offerings.find((offering) => offering.id === meeting.offeringId)?.semester}</span></div></li>)}</ul> : <p className="role-empty">No assigned classes today.</p>}</section>
      <section className="role-section"><div className="role-section-title"><h2>Upcoming schedule</h2><span>Assigned classes only</span></div>{data.scheduled.length ? <ul className="role-list">{data.scheduled.slice(0, 5).map((meeting) => <li key={meeting.id}><time>{formatDate(meeting.date, { day: "numeric", month: "short" })}</time><div><strong>{title(meeting.offeringId)}</strong><span>{formatTime(meeting.time)} · {meeting.room}</span></div></li>)}</ul> : <p className="role-empty">No upcoming assigned classes.</p>}</section></div>
      <div className="role-stack"><section className="role-section"><div className="role-section-title"><h2>Assigned subjects</h2><span>{data.offerings.length} offerings</span></div><ul className="subject-rows">{data.summaries.map(({ offering, present, eligible }) => <li key={offering.id}><div><strong>{offering.title}</strong><span>{offering.code} · Semester {offering.semester}</span></div><div className="numeric"><strong>{present} / {eligible}</strong><span>present / eligible</span></div></li>)}</ul><p className="role-footnote">Totals count finalized eligible student sessions. Subject reports arrive later.</p></section>
      <section className="role-section"><div className="role-section-title"><h2>Recent sessions</h2><span>Finalized</span></div>{data.recent.length ? <ul className="role-list">{data.recent.map((session) => <li key={session.id}><time>{formatDate(session.date, { day: "numeric", month: "short" })}</time><div><strong>{title(session.offeringId)}</strong><span>Finalized · detailed review later</span></div></li>)}</ul> : <p className="role-empty">No finalized sessions yet.</p>}</section></div></div>
  </Frame>;
}

export function StudentDashboard({ data, period }: { data: StudentData; period: string }) {
  const rows = data.summaries[period] ?? data.summaries.term;
  const selected = data.base.periods.find((item) => item.value === period) ?? data.base.periods[0];
  return <Frame role="Student" name={data.student.name}>
    <div className="role-heading"><div><h1>My attendance</h1><p>{data.student.name} · {data.student.enrollment_number} · Semester {data.offerings[0]?.semester ?? "—"}</p></div><span>{data.base.term.label}</span></div>
    <section className="student-lead"><div><p className="role-kicker">Ready for class</p><h2>Scan your class QR</h2><p>Ask your teacher for manual marking if you cannot scan.</p></div><div className="role-action"><Button disabled aria-label="Scan QR; available in a later checkpoint">Scan QR</Button><small>Scanner arrives in a later checkpoint.</small></div></section>
    <section className="role-section student-subjects"><div className="role-section-title"><div><h2>Subject attendance</h2><p>Only finalized eligible classes count.</p></div><div className="period-links" aria-label="Attendance period">{data.base.periods.map((item) => <Link key={item.value} href={item.value === "term" ? "/preview/student" : `/preview/student?period=${item.value}`} aria-current={selected.value === item.value ? "page" : undefined}>{item.value === "term" ? "Semester" : item.label}</Link>)}</div></div>
      <p className="period-caption">{selected.value === "term" ? "Semester view" : `${selected.label} monthly view`}</p>
      <ul className="student-subject-list">{rows.map((row) => <li key={row.offering.id}><div className="subject-name"><strong>{row.offering.title}</strong><span>{row.offering.code} · Semester {row.offering.semester}</span></div><div className="subject-count"><strong>{row.present} / {row.total}</strong><span>attended / eligible</span></div><div className={`subject-result status-${row.status}`}><strong>{formatPercentage(row.percentage)}</strong><span>{row.status === "meets" ? "Meets minimum" : row.status === "below" ? "Below minimum" : "No classes"}</span></div></li>)}</ul>
      <p className="role-footnote">Minimum: 75% in each subject. Monthly and semester counts use class dates; percentages are calculated from counts.</p>
    </section>
  </Frame>;
}
