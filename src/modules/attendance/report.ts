export type AttendanceStatus = "present" | "absent";
export type SessionState = "active" | "closed" | "finalized" | "cancelled";
export type AttendanceSummary = {
  present: number;
  total: number;
  percentage: number | null;
  status: "meets" | "below" | "no-classes";
};
export interface AttendanceData {
  class_meetings: { id: string; offering_id: string; class_date: string; state: string }[];
  attendance_sessions: { id: string; meeting_id: string; state: string }[];
  session_rosters: { session_id: string; student_id: string }[];
  attendance_records: { session_id: string; student_id: string; status: string }[];
}

export function summarize(present: number, total: number): AttendanceSummary {
  if (!Number.isInteger(present) || !Number.isInteger(total) || present < 0 || total < present) {
    throw new Error("Attendance counts must be nonnegative integers with present <= total.");
  }
  return {
    present, total,
    percentage: total === 0 ? null : (present / total) * 100,
    status: total === 0 ? "no-classes" : 4 * present >= 3 * total ? "meets" : "below",
  };
}

/** class_date is the stored Asia/Kolkata date, never the scan timestamp. */
export function calculateAttendance(data: AttendanceData, studentId: string, offeringId: string, month?: string): AttendanceSummary {
  const meetings = new Set(data.class_meetings.filter((meeting) =>
    meeting.offering_id === offeringId && meeting.state !== "cancelled" &&
    (!month || meeting.class_date.startsWith(`${month}-`)),
  ).map((meeting) => meeting.id));
  const roster = new Set(data.session_rosters.filter((row) => row.student_id === studentId).map((row) => row.session_id));
  const sessions = new Set(data.attendance_sessions.filter((session) =>
    session.state === "finalized" && meetings.has(session.meeting_id) && roster.has(session.id),
  ).map((session) => session.id));
  const present = new Set(data.attendance_records.filter((record) =>
    record.student_id === studentId && sessions.has(record.session_id) && record.status === "present",
  ).map((record) => record.session_id)).size;
  return summarize(present, sessions.size);
}

export function formatPercentage(value: number | null): string {
  return value === null ? "—" : `${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(value)}%`;
}
