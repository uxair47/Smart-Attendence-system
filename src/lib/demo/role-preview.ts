import fixture from "../../../data/demo/fixture.json";
import { calculateAttendance } from "@/modules/attendance/report";
import { getCoordinatorPreview } from "./fixture";

/** Fictional identities are fixed for the visual checkpoint; this is not authorization. */
export function getTeacherPreview() {
  const base = getCoordinatorPreview();
  const teacher = fixture.teachers[0];
  const offerings = base.offerings.filter((offering) => offering.teacherIds.includes(teacher.id));
  const offeringIds = new Set(offerings.map((offering) => offering.id));
  const scheduled = base.scheduled.filter((meeting) => offeringIds.has(meeting.offeringId));
  const recent = fixture.attendance_sessions.flatMap((session) => {
    const meeting = fixture.class_meetings.find((row) => row.id === session.meeting_id);
    if (!meeting || !offeringIds.has(meeting.offering_id) || session.state !== "finalized") return [];
    return [{ id: session.id, offeringId: meeting.offering_id, date: meeting.class_date, state: session.state }];
  }).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const summaries = offerings.map((offering) => {
    const rows = base.reports.term.filter((row) => row.offeringId === offering.id);
    return { offering, present: rows.reduce((sum, row) => sum + row.present, 0), eligible: rows.reduce((sum, row) => sum + row.total, 0) };
  });
  return { base, teacher, offerings, scheduled, recent, summaries };
}

export function getStudentPreview() {
  const base = getCoordinatorPreview();
  const student = fixture.students[2];
  const enrollment = fixture.student_subject_enrollments.filter((row) => row.student_id === student.id);
  const offerings = base.offerings.filter((offering) => enrollment.some((row) => row.offering_id === offering.id));
  return {
    base, student, offerings,
    summaries: Object.fromEntries(base.periods.map(({ value }) => [value, offerings.map((offering) => ({
      offering,
      ...calculateAttendance(fixture, student.id, offering.id, value === "term" ? undefined : value),
    }))])),
  };
}
