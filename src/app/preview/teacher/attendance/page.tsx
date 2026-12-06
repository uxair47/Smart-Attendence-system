import { notFound } from "next/navigation";
import { TeacherAttendance } from "@/components/roles/attendance-prototype";
export default async function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  const { getSimulatedClassPreview } = await import("@/lib/demo/role-preview");
  return <TeacherAttendance classroom={getSimulatedClassPreview()} />;
}
