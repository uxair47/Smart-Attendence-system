"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { formatDate, formatTime } from "@/lib/format";
import { counts, finalise, scan, startSimulation, type ScanOutcome, type SimulatedStudent } from "@/lib/demo/attendance-simulation";
import { saveAttendanceSimulation, useAttendanceSimulation } from "@/lib/demo/use-attendance-simulation";

type Classroom = { meeting: { id: string; offeringId: string; date: string; time: string; endTime: string; room: string }; offering: { title: string; code: string; semester: number }; roster: SimulatedStudent[]; studentId: string };
const messages: Record<ScanOutcome, { title: string; detail: string }> = {
  success: { title: "Attendance marked Present", detail: "The shared simulated teacher roster has updated." },
  duplicate: { title: "Already marked", detail: "This student already has a mark for the simulated session." },
  expired: { title: "QR expired", detail: "Ask the teacher to display the current simulated QR and try again." },
  closed: { title: "Session closed", detail: "Scanning has stopped. Ask the teacher about manual marking." },
  ineligible: { title: "Not on this class roster", detail: "This simulated student cannot mark attendance for this offering." },
  permission: { title: "Camera permission denied", detail: "This preview never opens a camera. Ask the teacher for manual marking." },
  network: { title: "Network failure", detail: "No attendance was recorded. Retry the simulated scan." },
  "no-session": { title: "No active session", detail: "Ask the teacher to start the simulated class first." },
};

export function TeacherAttendance({ classroom }: { classroom: Classroom }) {
  const session = useAttendanceSimulation();
  const [search, setSearch] = useState("");
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState(false);
  const [now, setNow] = useState(0);
  const [confirm, setConfirm] = useState(false);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);
  const current = session?.meetingId === classroom.meeting.id ? session : null;
  const totals = current ? counts(current, classroom.roster) : { present: 0, absent: 0, pending: classroom.roster.length };
  const shown = classroom.roster.filter((student) => `${student.name} ${student.enrollment}`.toLowerCase().includes(search.toLowerCase()));
  const seconds = current && now ? 30 - Math.floor((now - current.startedAt) / 1000) % 30 : 30;
  const rotation = current && now ? Math.floor((now - current.startedAt) / 30000) + 1 : 1;
  function mark(id: string, status: "present" | "absent") {
    if (!current || current.state === "finalized") return;
    if (!reason.trim()) { setReasonError(true); document.getElementById("manual-reason")?.focus(); return; }
    saveAttendanceSimulation({ ...current, marks: { ...current.marks, [id]: status }, manualEvents: [...(current.manualEvents ?? []), { studentId: id, status, reason: reason.trim() }] });
    setReason(""); setReasonError(false);
  }
  return <div className="session-page"><a className="skip-link" href="#main">Skip to attendance</a><header className="report-top"><Link href="/preview/teacher">DYD Attendance</Link><div className="preview-top-actions"><Link href="/preview/login">Switch workspace</Link><Badge variant="secondary">Simulated session</Badge></div></header><main id="main" className="session-main">
    <div className="session-heading"><div><Link href="/preview/teacher">Back to teacher overview</Link><h1>Class attendance</h1><p>{classroom.offering.title} · Semester {classroom.offering.semester} · {classroom.offering.code}</p></div><Badge variant="outline">{current ? current.state : "Not started"}</Badge></div>
    <div className="session-context"><strong>{formatDate(classroom.meeting.date)} · {formatTime(classroom.meeting.time)}–{formatTime(classroom.meeting.endTime)}</strong><span>{classroom.meeting.room} · {classroom.roster.length} eligible students</span></div>
    <div className="session-layout"><section className="session-control" aria-labelledby="qr-title"><h2 id="qr-title">Classroom QR preview</h2><p>Illustrative rotating pattern only. It cannot be scanned or verified.</p>
      <div className={`qr-panel ${current?.state === "active" ? "qr-active" : ""}`} aria-label={current?.state === "active" ? `Illustrative QR pattern, rotation ${rotation}` : "QR unavailable"}>{current?.state === "active" ? <div className="qr-grid" aria-hidden="true">{Array.from({ length: 121 }, (_, index) => <i key={index} className={(index * 17 + rotation * 13 + Math.floor(index / 11) * 7) % 5 < 2 ? "filled" : ""} />)}</div> : <span>{current?.state === "closed" ? "Scans closed" : current?.state === "finalized" ? "Finalized" : "Start the class to show a preview"}</span>}</div>
      {current?.state === "active" ? <p className="qr-time" aria-live="off">Preview changes in {seconds} seconds</p> : null}
      <div className="session-actions">{!current ? <Button onClick={() => saveAttendanceSimulation(startSimulation(classroom.meeting, Date.now()))}>Start simulated attendance</Button> : null}{current?.state === "active" ? <Button variant="outline" onClick={() => saveAttendanceSimulation({ ...current, state: "closed" })}>Close and review</Button> : null}{current?.state === "closed" ? <Button onClick={() => setConfirm(true)}>Review finalization</Button> : null}<Button variant="ghost" onClick={() => { if (window.confirm("Reset the simulated session for both previews? Historical fixture records stay unchanged.")) saveAttendanceSimulation(null); }}>Reset simulation</Button></div>
      {current?.state === "closed" && confirm ? <div className="finalize-confirm" role="group" aria-label="Finalization confirmation"><strong>Finalize this class?</strong><p>{totals.pending} Pending students will become Absent. This updates only the local simulated report.</p><div><Button onClick={() => { saveAttendanceSimulation(finalise(current, classroom.roster)); setConfirm(false); }}>Finalize attendance</Button><Button variant="outline" onClick={() => setConfirm(false)}>Keep reviewing</Button></div></div> : null}
      {current?.state === "finalized" ? <p className="session-notice" role="status">Finalized in this browser. Reports now include this fictional class.</p> : null}
    </section><section className="roster-panel" aria-labelledby="roster-title"><div className="roster-head"><div><h2 id="roster-title">Eligible roster</h2><p>Manual marks can be changed until finalization.</p></div><div className="roster-totals" aria-live="polite"><span><strong>{totals.present}</strong> Present</span><span><strong>{totals.absent}</strong> Absent</span><span><strong>{totals.pending}</strong> Pending</span></div></div><div className="roster-fields"><Field className="roster-search"><FieldLabel htmlFor="roster-search">Search students</FieldLabel><Input id="roster-search" name="roster-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name or enrollment…" autoComplete="off" /></Field><Field className="roster-reason" data-invalid={reasonError || undefined}><FieldLabel htmlFor="manual-reason">Reason for manual mark</FieldLabel><Input id="manual-reason" name="manual-reason" value={reason} onChange={(event) => { setReason(event.target.value); setReasonError(false); }} placeholder="For example, QR unavailable…" autoComplete="off" aria-invalid={reasonError} disabled={!current || current.state === "finalized"} />{reasonError ? <p role="alert">Enter a reason before manually marking attendance.</p> : null}</Field></div><ul className="roster-list">{shown.map((student) => { const status = current?.marks[student.id] ?? "pending"; return <li key={student.id}><div><strong>{student.name}</strong><span>{student.enrollment}</span></div><Badge variant={status === "pending" ? "outline" : "secondary"}>{status}</Badge><div className="roster-actions"><Button size="sm" variant={status === "present" ? "default" : "outline"} disabled={!current || current.state === "finalized"} onClick={() => mark(student.id, "present")}>Present</Button><Button size="sm" variant={status === "absent" ? "default" : "outline"} disabled={!current || current.state === "finalized"} onClick={() => mark(student.id, "absent")}>Absent</Button></div></li>; })}</ul>{shown.length === 0 ? <p className="roster-empty">No students match. Clear the search to see the roster.</p> : null}{current?.manualEvents?.length ? <div className="manual-history"><h3>Manual change history</h3><ul>{current.manualEvents.map((event, index) => <li key={index}>{classroom.roster.find((student) => student.id === event.studentId)?.name ?? event.studentId} marked {event.status}. Reason: {event.reason}</li>)}</ul></div> : null}</section></div>
  </main></div>;
}

export function StudentScanner({ classroom }: { classroom: Classroom }) {
  const session = useAttendanceSimulation();
  const [outcome, setOutcome] = useState<ScanOutcome | null>(null);
  const current = session?.meetingId === classroom.meeting.id ? session : null;
  function attempt(scenario: "normal" | "expired" | "permission" | "network" = "normal") {
    const result = scan(current, classroom.studentId, classroom.roster, Date.now(), scenario);
    if (result.outcome === "success") saveAttendanceSimulation(result.session);
    setOutcome(result.outcome);
  }
  return <div className="scan-page"><a className="skip-link" href="#main">Skip to scanner</a><header className="report-top"><Link href="/preview/student">DYD Attendance</Link><div className="preview-top-actions"><Link href="/preview/login">Switch workspace</Link><Badge variant="secondary">Simulation only</Badge></div></header><main id="main" className="scan-main"><Link href="/preview/student">Back to my attendance</Link><h1>Scan class QR</h1><p className="scan-intro">A camera is not opened. Choose a simulated result to see how attendance feedback works.</p><div className="scan-frame" aria-hidden="true"><div className="scan-corners"><span>QR preview area</span></div></div><div className="scan-class"><strong>{classroom.offering.title}</strong><span>{formatDate(classroom.meeting.date)} · {classroom.meeting.room}</span><Badge variant="outline">{current?.state ?? "No session"}</Badge></div><Button className="scan-primary" onClick={() => attempt()}>Simulate QR scan</Button>{outcome ? <div className={`scan-result scan-${outcome}`} role="status" aria-live="polite"><strong>{messages[outcome].title}</strong><p>{messages[outcome].detail}</p></div> : null}<section className="scan-scenarios" aria-labelledby="scenario-title"><h2 id="scenario-title">Try other simulated outcomes</h2><p>These controls demonstrate failures. They do not change attendance.</p><div><Button variant="outline" onClick={() => setOutcome("duplicate")}>Duplicate scan</Button><Button variant="outline" onClick={() => setOutcome("expired")}>Expired QR</Button><Button variant="outline" onClick={() => setOutcome("closed")}>Closed session</Button><Button variant="outline" onClick={() => setOutcome("ineligible")}>Ineligible student</Button><Button variant="outline" onClick={() => setOutcome("permission")}>Camera denied</Button><Button variant="outline" onClick={() => setOutcome("network")}>Network failure</Button></div></section><p className="scan-help">Unable to scan? Ask the teacher for manual marking. <Link href="/preview/reports/student">View my report</Link></p></main></div>;
}
