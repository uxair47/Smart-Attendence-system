import { describe, expect, it } from "vitest";
import fixture from "../data/demo/fixture.json";
import { calculateAttendance, summarize, type AttendanceData } from "../src/modules/attendance/report";
import { getCoordinatorPreview } from "../src/lib/demo/fixture";

describe("shared attendance calculation", () => {
  it("includes 75%, excludes below 75%, and keeps zero denominator neutral", () => {
    expect(summarize(3, 4)).toMatchObject({ status: "meets", percentage: 75 });
    expect(summarize(2, 4)).toMatchObject({ status: "below", percentage: 50 });
    expect(summarize(0, 0)).toMatchObject({ status: "no-classes", percentage: null });
    expect(summarize(74999, 100000).status).toBe("below");
  });
  it("rejects invalid counts", () => {
    expect(() => summarize(5, 4)).toThrow();
    expect(() => summarize(-1, 4)).toThrow();
    expect(() => summarize(1.5, 4)).toThrow();
  });
  it("matches documented fixture examples", () => {
    expect(calculateAttendance(fixture, "s1-01", "off-1-1")).toMatchObject({ present: 4, total: 4, percentage: 100 });
    expect(calculateAttendance(fixture, "s1-02", "off-1-1")).toMatchObject({ present: 3, total: 4, status: "meets" });
    expect(calculateAttendance(fixture, "s1-03", "off-1-1", "2026-09")).toMatchObject({ present: 2, total: 2 });
    expect(calculateAttendance(fixture, "s1-03", "off-1-1", "2026-10")).toMatchObject({ present: 0, total: 2 });
    expect(calculateAttendance(fixture, "s1-03", "off-1-1", "2026-11")).toMatchObject({ total: 0, percentage: null });
  });
  it("uses weighted term counts, never averages monthly percentages", () => {
    const data: AttendanceData = { class_meetings: [], attendance_sessions: [], session_rosters: [], attendance_records: [] };
    for (let index = 0; index < 12; index++) {
      const id = String(index);
      data.class_meetings.push({ id, offering_id: "o", class_date: index < 10 ? "2026-09-10" : "2026-10-10", state: "scheduled" });
      data.attendance_sessions.push({ id, meeting_id: id, state: "finalized" });
      data.session_rosters.push({ session_id: id, student_id: "s" });
      data.attendance_records.push({ session_id: id, student_id: "s", status: index === 8 || index === 9 ? "absent" : "present" });
    }
    expect(calculateAttendance(data, "s", "o").percentage).toBeCloseTo(83.3333);
    expect(calculateAttendance(data, "s", "o", "2026-09").percentage).toBe(80);
    expect(calculateAttendance(data, "s", "o", "2026-10").percentage).toBe(100);
  });
  it("uses roster and class date, excludes cancelled, active and closed sessions", () => {
    const data = structuredClone(fixture);
    data.attendance_records[0].recorded_at = "2026-10-01T00:01:00+05:30";
    expect(calculateAttendance(data, "s1-01", "off-1-1", "2026-09").present).toBe(2);
    data.student_subject_enrollments = [];
    expect(calculateAttendance(data, "s1-01", "off-1-1").total).toBe(4);
    data.attendance_sessions[0].state = "active";
    data.attendance_sessions[1].state = "closed";
    data.class_meetings[2].state = "cancelled";
    expect(calculateAttendance(data, "s1-01", "off-1-1").total).toBe(1);
    data.session_rosters = data.session_rosters.filter((row) => row.student_id !== "s1-01");
    expect(calculateAttendance(data, "s1-01", "off-1-1").total).toBe(0);
  });
});

describe("Coordinator fixture adapter", () => {
  it("derives counts, keeps periods real and distinguishes students from subject rows", () => {
    const data = getCoordinatorPreview();
    expect(data.activeSemesters).toEqual([1, 2, 3, 4]);
    expect(data.semesters).toHaveLength(8);
    expect(data.offerings).toHaveLength(8);
    expect(data.reports.term).toHaveLength(48);
    expect(new Set(data.reports.term.map((row) => row.studentId)).size).toBe(24);
    const below = data.reports.term.filter((row) => row.status === "below");
    expect(below).toHaveLength(16);
    expect(new Set(below.map((row) => row.studentId)).size).toBe(8);
    expect(data.reports["2026-11"].every((row) => row.percentage === null)).toBe(true);
    expect(data.scheduled).toHaveLength(8);
    expect(data.scheduled[0]).toMatchObject({ date: "2026-11-10", time: "09:00" });
    expect(data.pendingCorrections).toBe(0);
  });
});
