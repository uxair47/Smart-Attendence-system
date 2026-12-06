import { notFound } from "next/navigation";
import { StudentDashboard } from "@/components/roles/preview";
export default async function Page({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { getStudentPreview } = await import("@/lib/demo/role-preview");
  const data = getStudentPreview();
  const { period } = await searchParams;
  return <StudentDashboard data={data} period={period && data.summaries[period] ? period : "term"} />;
}
