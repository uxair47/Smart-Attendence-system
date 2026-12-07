"use client";

import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, CircleAlert, Clock3, Users, GraduationCap, Layers3, SearchX } from "lucide-react";
import { DashboardShell } from "./shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Input } from "@/components/ui/input";
import { AttendanceRecords } from "./attendance-records";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia } from "@/components/ui/empty";
import type { CoordinatorPreview, Offering, ReportRow } from "@/lib/demo/types";
import { formatPercentage, summarize } from "@/modules/attendance/report";
import { formatDate, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAttendanceSimulation } from "@/lib/demo/use-attendance-simulation";

const pageSize = 6;

function SubjectChart({ offerings, rows }: { offerings: Offering[]; rows: ReportRow[] }) {
  return <div className="subject-chart" aria-label="Attendance by subject">
    {offerings.map((offering) => {
      const report = rows.filter((row) => row.offeringId === offering.id);
      const summary = summarize(report.reduce((sum, row) => sum + row.present, 0), report.reduce((sum, row) => sum + row.total, 0));
      return <div className="chart-row" key={offering.id}>
        <div className="chart-subject"><span>{offering.title}</span><small>Sem {offering.semester} · {summary.present} / {summary.total} present</small></div>
        <div className="chart-track" aria-hidden="true"><div className="chart-fill" style={{ width: `${summary.percentage ?? 0}%` }} /><span className="chart-threshold" /></div>
        <div className="chart-count"><strong>{formatPercentage(summary.percentage)}</strong></div>
      </div>;
    })}
  </div>;
}

export function CoordinatorDashboard({ data }: { data: CoordinatorPreview }) {
  const session = useAttendanceSimulation();
  function withSimulation(row: ReportRow, selectedPeriod: string): ReportRow {
    if (session?.state !== "finalized" || session.offeringId !== row.offeringId || !session.marks[row.studentId] || (selectedPeriod !== "term" && !session.classDate.startsWith(`${selectedPeriod}-`))) return row;
    return { ...row, ...summarize(row.present + (session.marks[row.studentId] === "present" ? 1 : 0), row.total + 1) };
  }
  const search = useSearchParams();
  const semesterValue = search.get("semester") ?? "all";
  const semester = data.activeSemesters.includes(Number(semesterValue)) ? semesterValue : "all";
  const availableOfferings = data.offerings.filter((offering) => semester === "all" || offering.semester === Number(semester));
  const requestedSubject = search.get("subject") ?? "all";
  const subject = availableOfferings.some((offering) => offering.id === requestedSubject) ? requestedSubject : "all";
  const periodValue = search.get("period") ?? "term";
  const period = data.periods.some((item) => item.value === periodValue) ? periodValue : "term";
  const query = search.get("q") ?? "";
  const offerings = availableOfferings.filter((offering) => subject === "all" || offering.id === subject);
  const offeringIds = new Set(offerings.map((offering) => offering.id));
  const rows = data.reports[period].filter((row) => offeringIds.has(row.offeringId)).map((row) => withSimulation(row, period));
  const below = rows.filter((row) => row.status === "below");
  const belowStudents = new Set(below.map((row) => row.studentId)).size;
  const termRows = data.reports.term.filter((row) => offeringIds.has(row.offeringId)).map((row) => withSimulation(row, "term"));
  const studentCount = new Set(termRows.map((row) => row.studentId)).size;
  const teacherCount = new Set(offerings.flatMap((offering) => offering.teacherIds)).size;
  const hasClasses = rows.some((row) => row.total > 0);
  const matchingRows = below.filter((row) => `${row.name} ${row.enrollment} ${offerings.find((offering) => offering.id === row.offeringId)?.title}`.toLowerCase().includes(query.trim().toLowerCase()));
  const pages = Math.max(1, Math.ceil(matchingRows.length / pageSize));
  const requestedPage = Number(search.get("page") ?? 1);
  const page = Number.isFinite(requestedPage) ? Math.max(1, Math.min(pages, Math.floor(requestedPage))) : 1;
  const visibleRows = matchingRows.slice((page - 1) * pageSize, page * pageSize);
  const scheduled = data.scheduled.filter((meeting) => offeringIds.has(meeting.offeringId));
  const periodLabel = data.periods.find((item) => item.value === period)?.label;

  function update(values: Record<string, string>, push = false) {
    // History updates synchronously; useSearchParams may still reflect the prior transition.
    const params = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(values)) {
      if (!value || value === "all" || (key === "period" && value === "term") || (key === "page" && value === "1")) params.delete(key);
      else params.set(key, value);
    }
    const url = `${window.location.pathname}${params.size ? `?${params.toString()}` : ""}`;
    if (push) window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
  }

  function resetFilters() { update({ semester: "all", subject: "all", period: "term", q: "", page: "1" }, true); }

  return <DashboardShell referenceDate={data.referenceDate}>
    <div className="page-heading">
      <div><h1>Department overview</h1><p>Subject-wise attendance for the current term.</p></div>
      <div className="term-line"><CalendarDays aria-hidden="true" /><div><strong>{data.term.label}</strong><span>{formatDate(data.term.start, { month: "short", year: "numeric" })} – {formatDate(data.term.end, { month: "short", year: "numeric" })}</span></div></div>
    </div>
    <FieldGroup className="filter-bar"><span className="toolbar-label"><SlidersHorizontal aria-hidden="true" />View</span>
      <Field><FieldLabel htmlFor="semester" className="sr-only">Semester</FieldLabel><NativeSelect size="toolbar" id="semester" name="semester" value={semester} onChange={(event) => update({ semester: event.target.value, subject: "all", page: "1" }, true)}><NativeSelectOption value="all">All active semesters</NativeSelectOption>{data.activeSemesters.map((number) => <NativeSelectOption key={number} value={number}>Semester {number}</NativeSelectOption>)}</NativeSelect></Field>
      <Field><FieldLabel htmlFor="subject" className="sr-only">Subject</FieldLabel><NativeSelect size="toolbar" id="subject" name="subject" value={subject} onChange={(event) => update({ subject: event.target.value, page: "1" }, true)}><NativeSelectOption value="all">All subjects</NativeSelectOption>{availableOfferings.map((offering) => <NativeSelectOption key={offering.id} value={offering.id}>{offering.title}</NativeSelectOption>)}</NativeSelect></Field>
      <Field><FieldLabel htmlFor="period" className="sr-only">Attendance period</FieldLabel><NativeSelect size="toolbar" id="period" name="period" value={period} onChange={(event) => update({ period: event.target.value, page: "1" }, true)}>{data.periods.map((item) => <NativeSelectOption key={item.value} value={item.value}>{item.label}</NativeSelectOption>)}</NativeSelect></Field>
      <Button variant="ghost" onClick={resetFilters} disabled={semester === "all" && subject === "all" && period === "term" && !query && page === 1}>Reset filters</Button>
    </FieldGroup>

    <div className="metrics" aria-label="Department metrics">
      <div className="metric"><div><span>Enrolled students</span><Users aria-hidden="true" /></div><strong data-testid="student-count">{studentCount}</strong><p>Across selected subjects</p></div>
      <div className="metric"><div><span>Assigned teachers</span><GraduationCap aria-hidden="true" /></div><strong data-testid="teacher-count">{teacherCount}</strong><p>Teaching selected subjects</p></div>
      <div className="metric"><div><span>Active semesters</span><Layers3 aria-hidden="true" /></div><strong data-testid="semester-count">{data.activeSemesters.length}<small> / {data.semesters.length}</small></strong><p>In the current demo term</p></div>
      <div className={cn("metric", hasClasses && belowStudents > 0 && "metric-attention")}><div><a href="#attention">Students below minimum</a><CircleAlert aria-hidden="true" /></div><strong data-testid="below-count">{hasClasses ? belowStudents : "—"}</strong><p>{hasClasses ? `${below.length} subject records below 75%` : "No finalized classes in this period"}</p></div>
    </div>
    <span className="sr-only" role="status">{periodLabel}. {studentCount} students. {hasClasses ? `${belowStudents} students below minimum across ${below.length} subject records.` : "No classes in this period."}</span>

    <div className="dashboard-grid">
      <div className="review-column">
    <section id="attention" className="panel attention-panel" aria-labelledby="attention-title" tabIndex={-1}>
      <div className="attention-header"><div><div className="heading-with-count"><h2 id="attention-title">Below minimum</h2><Badge variant={below.length ? "danger" : "outline"}>{below.length} records</Badge></div><p>{hasClasses ? `${belowStudents} students across ${below.length} subject records · below 75%` : "No finalized attendance in this period"}</p></div><a className="text-link" href="#attendance-title">Insights<ArrowUpRight aria-hidden="true" /></a></div>
      <div className="table-tools"><Field><FieldLabel htmlFor="student-search" className="sr-only">Search below-minimum records</FieldLabel><Input id="student-search" name="q" type="search" autoComplete="off" spellCheck={false} placeholder="Search student or subject…" value={query} onChange={(event) => update({ q: event.target.value, page: "1" })} /></Field><span role="status">{matchingRows.length} matching records</span></div>
      {visibleRows.length ? <AttendanceRecords rows={visibleRows} offerings={offerings} period={periodLabel} page={page} pages={pages} /> : <Empty><EmptyHeader><EmptyMedia variant="icon">{query ? <SearchX aria-hidden="true" /> : <CalendarDays aria-hidden="true" />}</EmptyMedia><EmptyTitle>{query ? "No matching records" : hasClasses ? "No students below minimum" : "No attendance to review"}</EmptyTitle><EmptyDescription>{query ? "Try a different name, enrollment number or subject." : hasClasses ? "All students with finalized eligible classes meet the 75% minimum for this selection." : "Choose the full term or a month with finalized classes."}</EmptyDescription></EmptyHeader>{query ? <EmptyContent><Button variant="outline" onClick={() => update({ q: "", page: "1" })}>Clear search</Button></EmptyContent> : null}</Empty>}
      <div className="table-footer"><span>{matchingRows.length ? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, matchingRows.length)} of ${matchingRows.length} records` : "0 records"}</span><div><Button variant="outline" size="icon" aria-label="Previous page" disabled={page <= 1} onClick={() => update({ page: String(page - 1) }, true)}><ChevronLeft aria-hidden="true" /></Button><span>Page {page} of {pages}</span><Button variant="outline" size="icon" aria-label="Next page" disabled={page >= pages} onClick={() => update({ page: String(page + 1) }, true)}><ChevronRight aria-hidden="true" /></Button></div></div>
    </section>
        <section className="correction-summary" aria-labelledby="correction-title"><div className="correction-icon"><Check aria-hidden="true" /></div><div><h2 id="correction-title">{data.pendingCorrections} pending corrections</h2></div></section>
    <details className="report-note"><summary>How reports are calculated</summary><p>Reports count finalized eligible classes. Each subject rate uses the total present and eligible records for the selected period.</p></details>
      </div>
<aside className="insights-column" aria-label="Subject insights and class agenda">
      <section className="panel attendance-panel" aria-labelledby="attendance-title"><div className="panel-heading"><div><h2 id="attendance-title">Attendance by subject</h2><p>Present / eligible student attendances</p></div><Badge variant="outline">{periodLabel}</Badge></div>
        {hasClasses ? <SubjectChart offerings={offerings} rows={rows} /> : <Empty><EmptyHeader><EmptyMedia variant="icon"><CalendarDays aria-hidden="true" /></EmptyMedia><EmptyTitle>No classes this month</EmptyTitle><EmptyDescription>There are no finalized eligible classes in this period. Scheduled classes do not count yet.</EmptyDescription></EmptyHeader><EmptyContent><Button variant="outline" onClick={() => update({ period: "term", page: "1" }, true)}>View full term</Button></EmptyContent></Empty>}
        <div className="chart-footnote"><span className="legend-mark" aria-hidden="true" />75% reference<span>Finalized classes only. Student status is calculated per subject.</span></div>
      </section>
    </aside>
      <div className="schedule-column">
        <section className="panel schedule-panel" aria-labelledby="schedule-title"><div className="panel-heading"><div><h2 id="schedule-title">Upcoming classes</h2><p>From {formatDate(data.referenceDate, { day: "numeric", month: "short" })}</p></div><Badge variant="secondary">{scheduled.length}</Badge></div>
          <ol className="schedule-list">{scheduled.slice(0, 4).map((meeting) => {
            const offering = offerings.find((item) => item.id === meeting.offeringId)!;
            return <li key={meeting.id}><div className="class-time"><strong>{formatTime(meeting.time)}</strong><span>{formatDate(meeting.date, { day: "numeric", month: "short" })}</span></div><div className="class-detail"><h3>{offering.title}</h3><p>Sem {offering.semester} · {meeting.room}</p><span>{meeting.teacher}</span></div></li>;
          })}</ol>
          {scheduled.length === 0 ? <p className="schedule-empty">No upcoming classes for this selection.</p> : null}
          <div className="schedule-footer"><Clock3 aria-hidden="true" /><span>{scheduled.length > 4 ? `Showing the next 4 of ${scheduled.length} scheduled classes` : "All scheduled classes in this selection"}</span></div>
        </section>

      </div>
    </div>
  </DashboardShell>;
}
