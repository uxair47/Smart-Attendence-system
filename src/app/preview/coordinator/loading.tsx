import { Skeleton } from "@/components/ui/skeleton";
import { DashboardShell } from "@/components/coordinator/shell";
export default function Loading() {
  return <DashboardShell loading>
    <div className="page-heading"><div><h1>Department overview</h1><p role="status">Loading fictional overview…</p></div></div>
    <div className="loading-layout" aria-hidden="true">
      <Skeleton className="h-12 w-full" />
      <div className="loading-metrics">{[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-20" />)}</div>
      <div className="dashboard-grid">
        <div className="loading-records"><Skeleton className="h-6 w-40" /><Skeleton className="h-10 w-full" />{[0, 1, 2, 3, 4, 5].map((row) => <Skeleton key={row} className="h-14 w-full" />)}</div>
        <div className="loading-records"><Skeleton className="h-6 w-40" />{[0, 1, 2, 3].map((row) => <Skeleton key={row} className="h-12 w-full" />)}</div>
      </div>
    </div>
  </DashboardShell>;
}
