import { notFound } from "next/navigation";
import { Reports } from "@/components/roles/reports";
export default async function Page({ params, searchParams }: { params: Promise<{ role: string }>; searchParams: Promise<{ period?: string; semester?: string; subject?: string; below?: string; search?: string; preview_state?: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const [{ role }, filters] = await Promise.all([params, searchParams]);
  if (role !== "coordinator" && role !== "teacher" && role !== "student") notFound();
  if (filters.preview_state === "loading") {
    const { default: Loading } = await import("@/components/roles/report-loading");
    return <Loading role={role} />;
  }
  const { getCoordinatorPreview } = await import("@/lib/demo/fixture");
  const data = getCoordinatorPreview();
  if (role === "coordinator") return <Reports role={role} data={data} allowed={data.offerings.map((item) => item.id)} filters={filters} />;
  const { getTeacherPreview, getStudentPreview } = await import("@/lib/demo/role-preview");
  if (role === "teacher") return <Reports role={role} data={data} allowed={getTeacherPreview().offerings.map((item) => item.id)} filters={filters} />;
  const student = getStudentPreview();
  return <Reports role={role} data={data} allowed={student.offerings.map((item) => item.id)} studentId={student.student.id} filters={filters} />;
}
