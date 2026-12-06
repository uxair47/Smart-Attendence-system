"use client";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
export default function PreviewError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="state-page"><h1>Overview unavailable</h1><Alert variant="destructive"><AlertTitle>The fictional preview could not load.</AlertTitle><AlertDescription>Retry to reload the overview. If this continues, check the local development server.</AlertDescription></Alert><Button onClick={reset}>Retry overview</Button></main>;
}
