"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { ArrowUpRight, BookOpen, ClipboardList, GraduationCap, Eye, EyeOff } from "lucide-react";
import { Brand } from "../coordinator/shell";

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
    setMessage("Sign-in is not connected in this preview. Choose a demo workspace to continue.");
  }
  const spaces = [
    { role: "Student", description: "Scan for class and check subject attendance.", icon: GraduationCap },
    { role: "Teacher", description: "Run a class and review the attendance roster.", icon: BookOpen },
    { role: "Coordinator", description: "Review department attendance and reports.", icon: ClipboardList },
  ];
  return <div className="login-page"><a className="skip-link" href="#main">Skip to workspaces</a>
    <header className="entry-header"><Brand /><span>Design Your Degree</span></header>
    <main id="main" className="entry-main">
      <section className="entry-choices"><span className="demo-label">Demo preview</span><h1>Choose your workspace</h1>
        <p>Explore the department with fictional records. Your demo class stays in this browser when you switch roles.</p>
        <nav className="workspace-choices" aria-label="Demo workspaces">{spaces.map(({role, description, icon: Icon}) =>
          <Link key={role} href={`/preview/${role.toLowerCase()}`} aria-label={role}>
            <span className="choice-icon"><Icon aria-hidden="true" /></span><div><strong>{role}</strong><span>{description}</span></div><ArrowUpRight aria-hidden="true" />
          </Link>)}</nav>
      </section>
      <section className="login-panel"><h2>Sign-in preview</h2><p className="login-intro">Try the form with fictional details. This preview does not sign you in.</p>
      <div className="login-modes" role="group" aria-label="Identifier type"><Button type="button" aria-pressed={mode === "student"} variant={mode === "student" ? "default" : "outline"} onClick={() => { setMode("student"); setIdentifier(""); setAttempted(false); setMessage(""); }}>Student</Button><Button type="button" aria-pressed={mode === "staff"} variant={mode === "staff" ? "default" : "outline"} onClick={() => { setMode("staff"); setIdentifier(""); setAttempted(false); setMessage(""); }}>Teacher or coordinator</Button></div>
      <form onSubmit={submit} noValidate><FieldGroup className="login-fields"><Field data-invalid={identifierError || undefined}><FieldLabel htmlFor="identifier">{mode === "student" ? "Enrollment number" : "Staff email"}</FieldLabel><Input id="identifier" name="identifier" type={mode === "staff" ? "email" : "text"} inputMode={mode === "staff" ? "email" : "text"} autoComplete="username" spellCheck={false} value={identifier} onChange={(event) => setIdentifier(event.target.value)} aria-invalid={identifierError || undefined} aria-describedby={identifierError ? "identifier-error" : undefined} placeholder={mode === "student" ? "e.g. DEMO-S1-03…" : "e.g. teacher@example.com…"} /><FieldDescription id="identifier-error">{identifierError ? mode === "student" ? "Enter a valid enrollment number." : "Enter a valid staff email." : mode === "student" ? "Use the enrollment number issued by the department." : "Use your staff email address."}</FieldDescription></Field>
        <Field data-invalid={passwordError || undefined}><FieldLabel htmlFor="password">Password</FieldLabel><div className="login-password"><Input id="password" name="password" type={visible ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} aria-invalid={passwordError || undefined} aria-describedby={passwordError ? "password-error" : undefined} /><Button type="button" variant="ghost" onClick={() => setVisible((current) => !current)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}</Button></div>{passwordError ? <FieldDescription id="password-error">Enter a password.</FieldDescription> : null}</Field></FieldGroup><Button className="login-submit" type="submit">Check sign-in details</Button></form>
      <p className="login-message" role="status" aria-live="polite">{message}</p></section>
    </main>
  </div>;
}
