"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";

export function LoginPreview() {
  const [mode, setMode] = useState<"student" | "staff">("student");
  const [visible, setVisible] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [message, setMessage] = useState("");
  const identifierError = attempted && (mode === "student" ? !/^[A-Za-z0-9-]{3,}$/.test(identifier.trim()) : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier.trim()));
  const passwordError = attempted && password.length === 0;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (mode === "student" ? !/^[A-Za-z0-9-]{3,}$/.test(identifier.trim()) : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier.trim())) {
      document.getElementById("identifier")?.focus(); setMessage(""); return;
    }
    if (!password) { document.getElementById("password")?.focus(); setMessage(""); return; }
    setMessage("Sign-in is not connected in this preview. Choose a demo workspace below to inspect the interface.");
  }
  return <div className="login-page"><a className="skip-link" href="#main">Skip to sign-in</a>
    <div className="login-aside"><div className="brand"><div className="brand-line"><div className="brand-mark" aria-hidden="true">dyd<span>.</span></div><strong>Attendance</strong></div><p>University of Kashmir</p></div><div><p>Design Your Degree</p><p className="login-aside-title">Attendance, with every class accounted for.</p><p className="login-aside-copy">A single place for the department to record classes and understand subject attendance.</p></div><small>Fictional interface preview · University of Kashmir DYD</small></div>
    <main id="main" className="login-main"><div className="login-panel"><Badge variant="secondary">Demo preview · no sign-in</Badge><h1>Explore DYD Attendance</h1><p className="login-intro">Open any fictional workspace below. The sign-in form is a visual preview and does not authenticate.</p>
      <div className="login-modes" role="group" aria-label="Identifier type"><Button type="button" variant={mode === "student" ? "default" : "outline"} onClick={() => { setMode("student"); setIdentifier(""); setAttempted(false); setMessage(""); }}>Student</Button><Button type="button" variant={mode === "staff" ? "default" : "outline"} onClick={() => { setMode("staff"); setIdentifier(""); setAttempted(false); setMessage(""); }}>Teacher or coordinator</Button></div>
      <form onSubmit={submit} noValidate><FieldGroup className="login-fields"><Field data-invalid={identifierError || undefined}><FieldLabel htmlFor="identifier">{mode === "student" ? "Enrollment number" : "Staff email"}</FieldLabel><Input id="identifier" name="identifier" type={mode === "staff" ? "email" : "text"} inputMode={mode === "staff" ? "email" : "text"} autoComplete="username" spellCheck={false} value={identifier} onChange={(event) => setIdentifier(event.target.value)} aria-invalid={identifierError || undefined} aria-describedby={identifierError ? "identifier-error" : undefined} placeholder={mode === "student" ? "e.g. DEMO-S1-03…" : "e.g. teacher@example.com…"} /><FieldDescription id="identifier-error">{identifierError ? mode === "student" ? "Enter a valid enrollment number." : "Enter a valid staff email." : mode === "student" ? "Use the enrollment number issued by the department." : "Use your staff email address."}</FieldDescription></Field>
        <Field data-invalid={passwordError || undefined}><FieldLabel htmlFor="password">Password</FieldLabel><div className="login-password"><Input id="password" name="password" type={visible ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} aria-invalid={passwordError || undefined} aria-describedby={passwordError ? "password-error" : undefined} /><Button type="button" variant="ghost" onClick={() => setVisible((current) => !current)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? "Hide" : "Show"}</Button></div>{passwordError ? <FieldDescription id="password-error">Enter a password.</FieldDescription> : null}</Field></FieldGroup><Button className="login-submit" type="submit">Check sign-in details</Button></form>
      <p className="login-message" role="status" aria-live="polite">{message}</p><div className="login-demo"><h2>Open a demo workspace</h2><p>Switch roles at any time. Your simulated class stays available in this browser until you reset it.</p><nav aria-label="Demo workspaces"><Link href="/preview/coordinator">Coordinator</Link><Link href="/preview/teacher">Teacher</Link><Link href="/preview/student">Student</Link></nav><p className="login-flow">To review the class: open Teacher, select Class attendance, start the session, switch to Student to simulate a scan, then return to Teacher to close and finalize. Reports update after finalization.</p></div>
    </div></main>
  </div>;
}
