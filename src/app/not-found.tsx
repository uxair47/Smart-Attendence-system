import Link from "next/link";
export default function NotFound() {
  return <main className="state-page"><h1>Page unavailable</h1><p>The fictional Coordinator preview is only available on the local development server.</p>{process.env.NODE_ENV === "development" ? <Link className="text-link" href="/preview/coordinator">Open Coordinator preview</Link> : null}</main>;
}
