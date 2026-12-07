import { Skeleton } from "@/components/ui/skeleton";
import { DashboardShell } from "../coordinator/shell";
export default function Loading({role}: {role: "teacher" | "student" | "coordinator"}) {
  return <DashboardShell role={role} page="Reports" mainClass="report-main" loading><p className="role-kicker">Loading report…</p><Skeleton className="h-8 w-72 max-w-full" /><div className="report-filters flex flex-col gap-3 mt-5"><Skeleton className="h-10 w-full" /><Skeleton className="h-10 w-full" /></div><div className="report-results flex flex-col gap-3 p-5"><Skeleton className="h-7 w-48" /><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div></DashboardShell>;
}
