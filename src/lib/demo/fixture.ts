import fixture from "../../../data/demo/fixture.json";
import { calculateAttendance } from "@/modules/attendance/report";
import type { CoordinatorPreview } from "./types";

/** Only dynamically imported after the development gate in the preview route. */
export function getCoordinatorPreview(): CoordinatorPreview {
  const term = fixture.academic_terms.find((item) => item.is_current);
  if (!term) throw new Error("The fictional current term is missing.");
  const offerings = fixture.course_offerings.filter((offering) => offering.term_id === term.id).map((offering) => {
    const subject = fixture.subjects.find((item) => item.id === offering.subject_id);
    if (!subject) throw new Error(`Missing subject for ${offering.id}`);
    return {
      id: offering.id, semester: offering.semester_number, title: subject.title, code: subject.code,
      teacherIds: fixture.teacher_assignments.filter((row) => row.offering_id === offering.id).map((row) => row.teacher_id),
    };
  });
  const months = new Set([
    ...fixture.class_meetings.map((meeting) => meeting.class_date.slice(0, 7)),
    fixture.metadata.reference_date.slice(0, 7),
  ]);
  const periods = [{ value: "term", label: "Full term" }, ...Array.from(months).sort().map((month) => ({
    value: month,
    label: new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(`${month}-01T12:00:00+05:30`)),
  }))];
  const reports = Object.fromEntries(periods.map(({ value }) => [value, offerings.flatMap((offering) => {
    // Include historical roster members even if their current enrollment changes.
    const meetings = new Set(fixture.class_meetings.filter((meeting) => meeting.offering_id === offering.id).map((meeting) => meeting.id));
    const sessions = new Set(fixture.attendance_sessions.filter((session) => meetings.has(session.meeting_id)).map((session) => session.id));
    const ids = new Set([
      ...fixture.student_subject_enrollments.filter((row) => row.offering_id === offering.id).map((row) => row.student_id),
      ...fixture.session_rosters.filter((row) => sessions.has(row.session_id)).map((row) => row.student_id),
    ]);
    return Array.from(ids).map((studentId) => {
      const student = fixture.students.find((item) => item.id === studentId);
      if (!student) throw new Error(`Missing fictional student ${studentId}`);
      return {
        studentId, name: student.name, enrollment: student.enrollment_number, offeringId: offering.id,
        ...calculateAttendance(fixture, studentId, offering.id, value === "term" ? undefined : value),
      };
    });
  })]));
  const scheduled = fixture.class_meetings.filter((meeting) =>
    offerings.some((offering) => offering.id === meeting.offering_id) &&
    meeting.state === "scheduled" && meeting.class_date >= fixture.metadata.reference_date &&
    !fixture.attendance_sessions.some((session) => session.meeting_id === meeting.id),
  ).sort((a, b) => `${a.class_date}${a.start_time}`.localeCompare(`${b.class_date}${b.start_time}`)).map((meeting) => ({
    id: meeting.id, offeringId: meeting.offering_id, date: meeting.class_date,
    time: meeting.start_time, endTime: meeting.end_time,
    room: fixture.timetable_entries.find((row) => row.id === meeting.timetable_entry_id)?.room ?? "Room unassigned",
    teacher: fixture.teachers.find((teacher) => fixture.teacher_assignments.some((row) => row.teacher_id === teacher.id && row.offering_id === meeting.offering_id))?.name ?? "Teacher unassigned",
  }));
  return {
    referenceDate: fixture.metadata.reference_date,
    term: { id: term.id, label: term.label, start: term.starts_on, end: term.ends_on },
    semesters: fixture.semesters, activeSemesters: fixture.active_semesters, offerings, periods, reports, scheduled,
    pendingCorrections: fixture.correction_requests.length,
  };
}
