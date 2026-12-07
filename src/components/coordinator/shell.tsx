"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Users, GraduationCap, BookOpen, CalendarDays, ChartNoAxesCombined, ClipboardCheck, ScrollText, Menu, ScanLine, UserRound, ArrowRightLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/lib/format";

const navigation = [
  { label: "Students", icon: Users }, { label: "Teachers", icon: GraduationCap },
  { label: "Academics", icon: BookOpen }, { label: "Timetable", icon: CalendarDays },
  { label: "Corrections", icon: ClipboardCheck },
  { label: "Audit", icon: ScrollText },
];

type Role = "coordinator" | "teacher" | "student";
type Page = "Overview" | "Reports" | "Scan QR" | "Class attendance";

function Navigation({ role, page, onNavigate }: { role: Role; page: Page; onNavigate?: () => void }) {
  const destinations = [
    { label: "Overview", href: `/preview/${role}`, icon: LayoutDashboard },
    ...(role === "teacher" ? [{ label: "Class attendance", href: "/preview/teacher/attendance", icon: ClipboardCheck }] : []),
    ...(role === "student" ? [{ label: "Scan QR", href: "/preview/student/scan", icon: ScanLine }] : []),
    { label: "Reports", href: `/preview/reports/${role}`, icon: ChartNoAxesCombined },
  ];
  const unavailable = role === "coordinator" ? navigation : role === "student" ? [{label: "Profile", icon: UserRound}] : [];
  return <nav aria-label={`${role} navigation`} className="navigation">
    {destinations.map(({ label, href, icon: Icon }) => <Link key={href} href={href} aria-current={page === label ? "page" : undefined} className={page === label ? "nav-active" : undefined} onClick={onNavigate}><Icon aria-hidden="true" />{label}</Link>)}
    {unavailable.length > 0 && <p className="nav-note">Unavailable in demo</p>}
    {unavailable.map(({ label, icon: Icon }) => <span key={label} aria-disabled="true" className="nav-unavailable"><Icon aria-hidden="true" />{label}</span>)}
  </nav>;
}

export function Brand() {
  return <div className="brand"><div className="brand-line"><div className="brand-mark" aria-hidden="true">dyd<span>.</span></div><strong translate="no"><span className="sr-only">DYD </span>Attendance</strong></div><p>University of Kashmir</p></div>;
}

export function DashboardShell({ children, role = "coordinator", page = "Overview", name, detail, mainClass = "main-content", referenceDate, loading = false }: { children: React.ReactNode; role?: Role; page?: Page; name?: string; detail?: string; mainClass?: string; referenceDate?: string; loading?: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (loading) return;
    document.documentElement.dataset.previewReady = "true";
    return () => { delete document.documentElement.dataset.previewReady; };
  }, [loading]);
  const title = role[0].toUpperCase() + role.slice(1);
  const identity = name ?? (role === "coordinator" ? "Demo Coordinator" : title);
  return <div className={`app-shell workspace-${role}`}>
    <a className="skip-link" href="#main">Skip to {page.toLowerCase()}</a>
    <aside className="desktop-sidebar">
      <Brand />
      <div className="workspace-label">{title} workspace</div>
      <Navigation role={role} page={page} />
      <div className="sidebar-bottom">
        <Separator />
        <div className="identity"><div className="identity-initials" aria-hidden="true">{identity.split(" ").map(part => part[0]).slice(0, 2).join("")}</div><div><strong>{identity}</strong><p>{detail ?? "Design Your Degree"}</p></div></div>
      </div>
    </aside>
    <div className="workspace">
      <header className="topbar">
        <div className="breadcrumb">
          <div className="mobile-menu"><Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Open navigation"><Menu aria-hidden="true" /></Button></SheetTrigger>
            <SheetContent side="left"><SheetHeader><SheetTitle>DYD Attendance</SheetTitle><SheetDescription>{title} workspace · Fictional demo</SheetDescription></SheetHeader><Navigation role={role} page={page} onNavigate={() => setOpen(false)} /><div className="drawer-account"><strong>{identity}</strong><p>{detail ?? "Design Your Degree"}</p></div></SheetContent>
          </Sheet></div>
          <span>{title}</span><span aria-hidden="true" className="breadcrumb-slash">/</span><strong><span className="mobile-crumb">{page === "Overview" ? title : page}</span><span className="desktop-crumb">{page}</span></strong>
        </div>
        <div className="topbar-meta"><Badge variant="secondary">Demo preview</Badge><Link href="/preview/login"><ArrowRightLeft aria-hidden="true" />Switch workspace</Link></div>
      </header>
      <main id="main" tabIndex={-1} aria-busy={loading || undefined} className={mainClass}>{children}</main>
      {role === "student" && <nav className="student-shortcuts" aria-label="Student shortcuts"><Link href="/preview/student" aria-current={page === "Overview" ? "page" : undefined}>Home</Link><Link href="/preview/student/scan" aria-current={page === "Scan QR" ? "page" : undefined}>Scan</Link><Link href="/preview/reports/student" aria-current={page === "Reports" ? "page" : undefined}>Reports</Link><span aria-disabled="true">Profile · Soon</span></nav>}
      <footer className="workspace-footer"><span>Design Your Degree · University of Kashmir</span><span>{referenceDate ? `Preview date: ${formatDate(referenceDate)} · Asia/Kolkata` : "Fictional preview"}</span></footer>
    </div>
  </div>;
}
