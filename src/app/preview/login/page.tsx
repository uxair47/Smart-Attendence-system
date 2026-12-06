import { notFound } from "next/navigation";
export default async function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  const { LoginPreview } = await import("@/components/roles/login");
  return <LoginPreview />;
}
