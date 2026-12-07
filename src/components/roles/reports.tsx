"use client";

import { DashboardShell } from "../coordinator/shell";
import Link from "next/link";
import { useAttendanceSimulation } from "@/lib/demo/use-attendance-simulation";
import { summarize } from "@/modules/attendance/report";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { formatPercentage } from "@/modules/attendance/report";
import type { CoordinatorPreview, ReportRow } from "@/lib/demo/types";

type Role = "coordinator" | "teacher" | "student";
type Filters = { period?: string; semester?: string; subject?: string; below?: string; search?: string };
export function Reports({ role, data, allowed, studentId, filters }: { role: Role; data: CoordinatorPreview; allowed: string[]; studentId?: string; filters: Filters }) {
  const session = useAttendanceSimulation();
  const period = data.periods.some((item) => item.value === filters.period) ? filters.period! : "term";
  const semester = data.activeSemesters.includes(Number(filters.semester)) ? filters.semester! : "all";
  const offerings = data.offerings.filter((item) => allowed.includes(item.id) && (semester === "all" || item.semester === Number(semester)));
  const subject = offerings.some((item) => item.id === filters.subject) ? filters.subject! : "all";
  const search = role === "student" ? "" : (filters.search ?? "").slice(0, 80).trim();
  const below = role !== "student" && filters.below === "1";
  const rows = data.reports[period].map((row) => {
    if (session?.state !== "finalized" || session.offeringId !== row.offeringId || !session.marks[row.studentId] || (period !== "term" && !session.classDate.startsWith(`${period}-`))) return row;
    return { ...row, ...summarize(row.present + (session.marks[row.studentId] === "present" ? 1 : 0), row.total + 1) };
  }).filter((row) => allowed.includes(row.offeringId) && (!studentId || row.studentId === studentId) && (semester === "all" || data.offerings.find((item) => item.id === row.offeringId)?.semester === Number(semester)) && (subject === "all" || row.offeringId === subject) && (!below || row.status === "below") && (!search || `${row.name} ${row.enrollment}`.toLowerCase().includes(search.toLowerCase())));
  const path = `/preview/reports/${role}`;
  return <DashboardShell role={role} page="Reports" mainClass="report-main"><div className="report-heading"><div><Link href={`/preview/${role}`}>Back to {role} overview</Link><h1>{role === "student" ? "My attendance report" : role === "teacher" ? "Assigned subject reports" : "Department attendance reports"}</h1><p>{role === "student" ? "Only your fictional preview records are shown." : role === "teacher" ? "Only Teacher 01’s assigned offerings are shown." : "Fictional department records across active semesters."}</p></div><span>{data.term.label}</span></div>
    <form action={path} method="get" className="report-filters"><FieldGroup><Field><FieldLabel htmlFor="report-period">Period</FieldLabel><NativeSelect id="report-period" name="period" defaultValue={period}>{data.periods.map((item) => <NativeSelectOption key={item.value} value={item.value}>{item.value === "term" ? "Full semester" : item.label}</NativeSelectOption>)}</NativeSelect></Field>{role !== "student" ? <Field><FieldLabel htmlFor="report-semester">Semester</FieldLabel><NativeSelect id="report-semester" name="semester" defaultValue={semester}><NativeSelectOption value="all">All assigned</NativeSelectOption>{data.activeSemesters.map((item) => <NativeSelectOption key={item} value={String(item)} disabled={!data.offerings.some((offering) => allowed.includes(offering.id) && offering.semester === item)}>Semester {item}</NativeSelectOption>)}</NativeSelect></Field> : null}<Field><FieldLabel htmlFor="report-subject">Subject</FieldLabel><NativeSelect id="report-subject" name="subject" defaultValue={subject}><NativeSelectOption value="all">All subjects</NativeSelectOption>{offerings.map((item) => <NativeSelectOption key={item.id} value={item.id}>{item.title} · Sem {item.semester}</NativeSelectOption>)}</NativeSelect></Field>{role !== "student" ? <Field><FieldLabel htmlFor="report-search">Student search</FieldLabel><Input id="report-search" name="search" defaultValue={search} placeholder="Name or enrollment…" autoComplete="off" spellCheck={false} /></Field> : null}</FieldGroup><div className="report-filter-actions">{role !== "student" ? <label className="report-check"><input type="checkbox" name="below" value="1" defaultChecked={below} /> Below 75% only</label> : null}<Button type="submit">Apply filters</Button><Link href={path}>Clear</Link></div></form>
    <section className="report-results" aria-labelledby="report-results-title"><div className="report-results-heading"><div><h2 id="report-results-title">{period === "term" ? "Semester attendance" : `${data.periods.find((item) => item.value === period)?.label} attendance`}</h2><p>{rows.length} {role === "student" ? "subject" : "student-subject"} records · finalized eligible classes only</p></div><span>75% minimum per subject</span></div>{rows.length ? <><div className="report-desktop"><Table><TableHeader><TableRow>{role !== "student" ? <TableHead>Student</TableHead> : null}<TableHead>Subject</TableHead><TableHead>Semester</TableHead><TableHead className="numeric">Attended</TableHead><TableHead className="numeric">Eligible</TableHead><TableHead className="numeric">Attendance</TableHead></TableRow></TableHeader><TableBody>{rows.map((row) => <ReportTableRow key={`${row.studentId}-${row.offeringId}`} row={row} data={data} showStudent={role !== "student"} />)}</TableBody></Table></div><ul className="report-mobile">{rows.map(row => {
      const offering = data.offerings.find(item => item.id === row.offeringId);
      return <li key={`${row.studentId}-${row.offeringId}`}>
        <div><strong>{role === "student" ? offering?.title : row.name}</strong>
          {role !== "student" && <><span>{row.enrollment}</span><span>{offering?.title}</span></>}
          <span>Semester {offering?.semester}</span>
        </div>
        <div className={`report-status status-${row.status}`}><strong>{formatPercentage(row.percentage)}</strong>
          <span>{row.present} / {row.total} attended</span><small>{statusLabel(row.status)}</small>
        </div>
      </li>;
    })}</ul></> : <Empty><EmptyHeader><EmptyTitle>{period !== "term" && data.reports[period].every((row) => row.total === 0) ? "No classes this month" : "No matching records"}</EmptyTitle><EmptyDescription>{period !== "term" && data.reports[period].every((row) => row.total === 0) ? "Choose another period or the full semester." : "Change or clear the filters to see more records."}</EmptyDescription></EmptyHeader><EmptyContent><Link href={path}>Clear filters</Link></EmptyContent></Empty>}</section><details className="report-explanation"><summary>How to read this report</summary><p>A dash means there were no finalized eligible classes. Semester percentages use attended and eligible class counts across the semester.</p></details></DashboardShell>;
}

function statusLabel(status: ReportRow["status"]) { return status === "meets" ? "Meets minimum" : status === "below" ? "Below minimum" : "No classes"; }
function ReportTableRow({ row, data, showStudent }: { row: ReportRow; data: CoordinatorPreview; showStudent: boolean }) {
  const offering = data.offerings.find((item) => item.id === row.offeringId);
  return <TableRow>{showStudent ? <TableCell><strong>{row.name}</strong><small>{row.enrollment}</small></TableCell> : null}<TableCell>{offering?.title}</TableCell><TableCell>{offering?.semester}</TableCell><TableCell className="numeric">{row.present}</TableCell><TableCell className="numeric">{row.total}</TableCell><TableCell className={`numeric report-status status-${row.status}`}><strong>{formatPercentage(row.percentage)}</strong><small>{statusLabel(row.status)}</small></TableCell></TableRow>;
}
