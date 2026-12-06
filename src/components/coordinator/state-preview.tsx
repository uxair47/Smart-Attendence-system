"use client";
import { useRouter } from "next/navigation";
import PreviewError from "@/app/preview/coordinator/error";

/** Explicit development-only visual harness; never simulates a successful request. */
export function ErrorStatePreview() {
  const router = useRouter();
  return <PreviewError error={new Error("Visual review state")} reset={() => router.replace("/preview/coordinator")} />;
}
