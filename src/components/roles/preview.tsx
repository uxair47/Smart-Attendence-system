"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useAttendanceSimulation } from "@/lib/demo/use-attendance-simulation";
import { formatPercentage, summarize } from "@/modules/attendance/report";
import { DashboardShell } from "../coordinator/shell";
import { ScanLine, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate, formatTime } from "@/lib/format";
import type { getStudentPreview, getTeacherPreview } from "@/lib/demo/role-preview";

type TeacherData = ReturnType<typeof getTeacherPreview>;
type StudentData = ReturnType<typeof getStudentPreview>;

export function TeacherDashboard({ data }: { data: TeacherData }) {
  const session = useAttendanceSimulation();
  const next = data.scheduled.find(meeting => meeting.id === session?.meetingId) ?? data.scheduled[0];
  const remaining = data.scheduled.filter(meeting => meeting.id !== next?.id);
  const title = (id: string) => data.offerings.find((offering) => offering.id === id)?.title ?? "Subject unavailable";
  const sessionLabels = {
    active: ["Attendance open", "Open attendance"],
    closed: ["Closed for review", "Review attendance"],
    finalized: ["Class finalized", "View attendance"],
  };
  const [classStatus, action] = session ? sessionLabels[session.state] : [
    next?.date === data.base.referenceDate ? "Today’s class" : "Next assigned class", "Start attendance",
  ];
  return <DashboardShell role="teacher" name={data.teacher.name} detail={data.teacher.email} referenceDate={data.base.referenceDate} mainClass="role-main">
    <div className="role-heading"><div><h1>Teaching overview</h1><p>{data.teacher.name} · {data.teacher.faculty_code}</p></div><span>{formatDate(data.base.referenceDate, { weekday: "long", day: "numeric", month: "long" })}</span></div>
    <section className="teacher-lead" aria-labelledby="next-class"><div><p className="role-kicker"><CalendarClock aria-hidden="true" />{classStatus}</p><h2 id="next-class">{next ? title(next.offeringId) : "No upcoming class"}</h2><p>{next ? `${formatDate(next.date)} · ${formatTime(next.time)}–${formatTime(next.endTime)} · ${next.room}` : "Your assigned schedule has no upcoming meetings."}</p></div><div className="role-action">{next ? <Button asChild><Link href="/preview/teacher/attendance">{action}</Link></Button> : <Button disabled>Start attendance</Button>}<small>Simulated classroom session</small></div></section>
    <div className="role-columns"><div className="role-stack"><section className="role-section"><div className="role-section-title"><h2>Upcoming schedule</h2><span>Assigned classes only</span></div>{remaining.length ? <ul className="role-list">{remaining.slice(0, 5).map((meeting) => <li key={meeting.id}><time>{formatDate(meeting.date, { day: "numeric", month: "short" })}</time><div><strong>{title(meeting.offeringId)}</strong><span>{formatTime(meeting.time)} · {meeting.room}</span></div></li>)}</ul> : <p className="role-empty">No upcoming assigned classes.</p>}</section>
      <section className="role-section"><div className="role-section-title"><h2>Recent sessions</h2><span>Finalized</span></div>{data.recent.length || session?.state === "finalized" ? <ul className="role-list">{session?.state === "finalized" ? <li><time>{formatDate(session.classDate, { day: "numeric", month: "short" })}</time><div><strong>{title(session.offeringId)}</strong><span>Finalized · demo class</span></div></li> : null}{data.recent.map((recent) => <li key={recent.id}><time>{formatDate(recent.date, { day: "numeric", month: "short" })}</time><div><strong>{title(recent.offeringId)}</strong><span>Finalized</span></div></li>)}</ul> : <p className="role-empty">No finalized sessions yet.</p>}</section></div>
      <div className="role-stack"><section className="role-section"><div className="role-section-title"><h2>Assigned subjects</h2><span>{data.offerings.length} offerings</span></div><ul className="subject-rows">{data.summaries.map(({ offering, present, eligible }) => { const added = session?.state === "finalized" && session.offeringId === offering.id ? Object.values(session.marks).filter((value) => value === "present").length : 0; const total = session?.state === "finalized" && session.offeringId === offering.id ? Object.keys(session.marks).length : 0; return <li key={offering.id}><div><strong>{offering.title}</strong><span>{offering.code} · Semester {offering.semester}</span></div><div className="numeric"><strong>{present + added} / {eligible + total}</strong><span>present / eligible</span></div></li>; })}</ul><p className="role-footnote">Present and eligible student attendances in finalized classes.</p></section>
      </div></div>
  </DashboardShell>;
}

export function StudentDashboard({ data, period }: { data: StudentData; period: string }) {
  const session = useAttendanceSimulation();
  const router = useRouter();
  const rows = data.summaries[period] ?? data.summaries.term;
  const selected = data.base.periods.find((item) => item.value === period) ?? data.base.periods[0];
  return <DashboardShell role="student" name={data.student.name} detail={data.student.enrollment_number} referenceDate={data.base.referenceDate} mainClass="role-main student-main">
    <div className="role-heading"><div><h1>My attendance</h1><p>{data.student.name} · {data.student.enrollment_number} · Semester {data.offerings[0]?.semester ?? "—"}</p></div><span>{data.base.term.label}</span></div>
    <section className="student-lead"><div><h2>Class check-in</h2><p>Ask your teacher for manual marking if you cannot scan.</p></div><div className="role-action"><Button asChild><Link href="/preview/student/scan"><ScanLine aria-hidden="true" />Scan QR</Link></Button><small>Simulated scan · No camera</small></div></section>
    <section className="role-section student-subjects"><div className="role-section-title"><div><h2>Subject attendance</h2><p>75% minimum in each subject.</p></div><label className="mobile-period">Attendance period<NativeSelect value={selected.value} onChange={event => router.push(event.target.value === "term" ? "/preview/student" : `/preview/student?period=${event.target.value}`)}>{data.base.periods.map(item => <NativeSelectOption key={item.value} value={item.value}>{item.value === "term" ? "Semester" : item.label}</NativeSelectOption>)}</NativeSelect></label><nav className="period-links" aria-label="Attendance period">{data.base.periods.map((item) => <Link key={item.value} href={item.value === "term" ? "/preview/student" : `/preview/student?period=${item.value}`} aria-current={selected.value === item.value ? "page" : undefined}>{item.value === "term" ? "Semester" : item.label}</Link>)}</nav></div>
      <ul className="student-subject-list">{rows.map((row) => { const include = session?.state === "finalized" && session.offeringId === row.offering.id && (period === "term" || session.classDate.startsWith(`${period}-`)) && session.marks[data.student.id]; const summary = include ? summarize(row.present + (session.marks[data.student.id] === "present" ? 1 : 0), row.total + 1) : row; return <li key={row.offering.id}><div className="subject-name"><strong>{row.offering.title}</strong><span>{row.offering.code}</span></div><div className="subject-count"><strong>{summary.present} / {summary.total}</strong><span>attended / eligible</span>{summary.percentage !== null && <div className="subject-meter" aria-hidden="true"><i style={{ width: `${summary.percentage}%` }} /></div>}</div><div className={`subject-result status-${summary.status}`}><strong>{formatPercentage(summary.percentage)}</strong><span>{summary.status === "meets" ? "Meets minimum" : summary.status === "below" ? "Below minimum" : "No classes"}</span></div></li>; })}</ul>
      <details className="role-footnote"><summary>How attendance is calculated</summary><p>Each bar marks the 75% minimum. Counts include finalized classes where you were eligible. The month follows the class date. Semester percentages use the total counts.</p></details>
    </section>
  </DashboardShell>;
}
