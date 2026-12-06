import { notFound } from "next/navigation";
import { TeacherDashboard } from "@/components/roles/preview";
export default async function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  const { getTeacherPreview } = await import("@/lib/demo/role-preview");
  return <TeacherDashboard data={getTeacherPreview()} />;
}
