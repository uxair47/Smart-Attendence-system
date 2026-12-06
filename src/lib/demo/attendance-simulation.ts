import { calculateAttendance, type AttendanceData, type AttendanceStatus } from "@/modules/attendance/report";

export const SIMULATION_KEY = "dyd-attendance-phase-1c3-v1";
export type SimulatedSession = {
  version: 1;
  meetingId: string;
  offeringId: string;
  classDate: string;
  state: "active" | "closed" | "finalized";
  startedAt: number;
  marks: Record<string, AttendanceStatus>;
  manualEvents?: { studentId: string; status: AttendanceStatus; reason: string }[];
};
export type SimulatedStudent = { id: string; name: string; enrollment: string };
export type ScanOutcome = "success" | "duplicate" | "expired" | "closed" | "ineligible" | "permission" | "network" | "no-session";

export function parseSimulation(raw: string | null): SimulatedSession | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as SimulatedSession;
    if (value.version !== 1 || !value.meetingId || !value.offeringId || !["active", "closed", "finalized"].includes(value.state) || typeof value.marks !== "object" || value.marks === null) return null;
    return value;
  } catch { return null; }
}
export function startSimulation(meeting: { id: string; offeringId: string; date: string }, now: number): SimulatedSession {
  return { version: 1, meetingId: meeting.id, offeringId: meeting.offeringId, classDate: meeting.date, state: "active", startedAt: now, marks: {}, manualEvents: [] };
}
export function counts(session: SimulatedSession, roster: SimulatedStudent[]) {
  const present = roster.filter((student) => session.marks[student.id] === "present").length;
  const absent = roster.filter((student) => session.marks[student.id] === "absent").length;
  return { present, absent: session.state === "finalized" ? roster.length - present : absent, pending: session.state === "finalized" ? 0 : roster.length - present - absent };
}
export function scan(session: SimulatedSession | null, studentId: string, roster: SimulatedStudent[], now: number, scenario: "normal" | "expired" | "permission" | "network" = "normal"): { outcome: ScanOutcome; session: SimulatedSession | null } {
  if (scenario === "permission") return { outcome: "permission", session };
  if (scenario === "network") return { outcome: "network", session };
  if (!session) return { outcome: "no-session", session };
  if (session.state !== "active") return { outcome: "closed", session };
  if (!roster.some((student) => student.id === studentId)) return { outcome: "ineligible", session };
  if (session.marks[studentId]) return { outcome: "duplicate", session };
  if (scenario === "expired" || now < session.startedAt) return { outcome: "expired", session };
  return { outcome: "success", session: { ...session, marks: { ...session.marks, [studentId]: "present" } } };
}
export function finalise(session: SimulatedSession, roster: SimulatedStudent[]): SimulatedSession {
  if (session.state !== "closed") throw new Error("Close the simulated session before finalizing.");
  return { ...session, state: "finalized", marks: Object.fromEntries(roster.map((student) => [student.id, session.marks[student.id] ?? "absent"])) };
}
export function simulatedSummary(data: AttendanceData, session: SimulatedSession | null, roster: SimulatedStudent[], studentId: string, offeringId: string, month?: string) {
  if (!session || session.state !== "finalized" || session.offeringId !== offeringId) return calculateAttendance(data, studentId, offeringId, month);
  const extended: AttendanceData = {
    class_meetings: [...data.class_meetings, { id: session.meetingId, offering_id: session.offeringId, class_date: session.classDate, state: "scheduled" }],
    attendance_sessions: [...data.attendance_sessions, { id: `sim-${session.meetingId}`, meeting_id: session.meetingId, state: "finalized" }],
    session_rosters: [...data.session_rosters, ...roster.map((student) => ({ session_id: `sim-${session.meetingId}`, student_id: student.id }))],
    attendance_records: [...data.attendance_records, ...Object.entries(session.marks).map(([id, status]) => ({ session_id: `sim-${session.meetingId}`, student_id: id, status }))],
  };
  return calculateAttendance(extended, studentId, offeringId, month);
}
