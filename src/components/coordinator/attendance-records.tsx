import { CircleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from "@/components/ui/table";
import type { Offering, ReportRow } from "@/lib/demo/types";
import { formatPercentage } from "@/modules/attendance/report";

export function AttendanceRecords({ rows, offerings, period, page, pages }: {
  rows: ReportRow[];
  offerings: Offering[];
  period: string | undefined;
  page: number;
  pages: number;
}) {
  const byId = new Map(offerings.map((offering) => [offering.id, offering]));

  return <>
    <div className="desktop-records">
      <Table>
        <TableCaption className="sr-only">Below-minimum attendance for {period}. Page {page} of {pages}.</TableCaption>
        <TableHeader><TableRow>
          <TableHead scope="col">Student</TableHead>
          <TableHead scope="col">Subject</TableHead>
          <TableHead scope="col" className="numeric">Attended / held</TableHead>
          <TableHead scope="col" className="numeric">Attendance & status</TableHead>
        </TableRow></TableHeader>
        <TableBody>{rows.map((row) => {
          const offering = byId.get(row.offeringId)!;
          return <TableRow key={`${row.studentId}-${row.offeringId}`}>
            <TableCell><strong>{row.name}</strong><small translate="no">{row.enrollment}</small></TableCell>
            <TableCell><span>{offering.title}</span><small>Semester {offering.semester}</small></TableCell>
            <TableCell className="numeric">{row.present}<span className="count-divider"> / {row.total}</span></TableCell>
            <TableCell className="numeric"><div className="record-status">
              <strong className="attendance-value">{formatPercentage(row.percentage)}</strong>
              <span className="status-label"><CircleAlert aria-hidden="true" />Below minimum</span>
            </div></TableCell>
          </TableRow>;
        })}</TableBody>
      </Table>
    </div>
    <ul className="mobile-records" aria-label="Below-minimum attendance records">
      {rows.map((row) => {
        const offering = byId.get(row.offeringId)!;
        return <li key={`${row.studentId}-${row.offeringId}`}>
          <article className="attendance-record">
            <div className="record-heading">
              <div><h3>{row.name}</h3><p translate="no">{row.enrollment}</p></div>
              <strong className="attendance-value"><span className="sr-only">Attendance </span>{formatPercentage(row.percentage)}</strong>
            </div>
            <p className="record-subject">{offering.title}<span>Semester {offering.semester}</span></p>
            <div className="record-footer">
              <p><strong>{row.present} / {row.total}</strong> attended</p>
              <Badge variant="danger"><CircleAlert aria-hidden="true" />Below minimum</Badge>
            </div>
          </article>
        </li>;
      })}
    </ul>
  </>;
}
