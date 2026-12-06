import { redirect, notFound } from "next/navigation";
export default function Home() {
  if (process.env.NODE_ENV !== "development") notFound();
  redirect("/preview/coordinator");
}
