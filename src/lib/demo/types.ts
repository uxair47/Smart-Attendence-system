import type { AttendanceSummary } from "@/modules/attendance/report";

export interface Offering {
  id: string;
  semester: number;
  title: string;
  code: string;
  teacherIds: string[];
}
export interface ReportRow extends AttendanceSummary {
  studentId: string;
  name: string;
  enrollment: string;
  offeringId: string;
}
export interface ScheduledClass {
  id: string;
  offeringId: string;
  date: string;
  time: string;
  endTime: string;
  room: string;
  teacher: string;
}
export interface CoordinatorPreview {
  referenceDate: string;
  term: { id: string; label: string; start: string; end: string };
  semesters: number[];
  activeSemesters: number[];
  offerings: Offering[];
  periods: { value: string; label: string }[];
  reports: Record<string, ReportRow[]>;
  scheduled: ScheduledClass[];
  pendingCorrections: number;
}
