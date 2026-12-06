import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CoordinatorDashboard } from "@/components/coordinator/dashboard";
import Loading from "./loading";

export default async function CoordinatorPage({ searchParams }: { searchParams: Promise<{ preview_state?: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { preview_state } = await searchParams;
  if (preview_state === "loading") return <Loading />;
  if (preview_state === "error") {
    const { ErrorStatePreview } = await import("@/components/coordinator/state-preview");
    return <ErrorStatePreview />;
  }
  const { getCoordinatorPreview } = await import("@/lib/demo/fixture");
  return <Suspense fallback={<Loading />}><CoordinatorDashboard data={getCoordinatorPreview()} /></Suspense>;
}
