"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Users, GraduationCap, BookOpen, CalendarDays, ChartNoAxesCombined, ClipboardCheck, ScrollText, Menu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/lib/format";

const navigation = [
  { label: "Students", icon: Users }, { label: "Teachers", icon: GraduationCap },
  { label: "Academics", icon: BookOpen }, { label: "Timetable", icon: CalendarDays },
  { label: "Reports", icon: ChartNoAxesCombined }, { label: "Corrections", icon: ClipboardCheck },
  { label: "Audit", icon: ScrollText },
];

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  return <nav aria-label="Coordinator navigation" className="navigation">
    <a href="/preview/coordinator" aria-current="page" className="nav-active" onClick={onNavigate}><LayoutDashboard aria-hidden="true" />Overview</a>
    <p className="nav-note">Not in this preview</p>
    {navigation.map(({ label, icon: Icon }) => label === "Reports" ? <Link key={label} href="/preview/reports/coordinator" onClick={onNavigate}><Icon aria-hidden="true" />Reports</Link> : <span key={label} aria-disabled="true" className="nav-unavailable"><Icon aria-hidden="true" />{label}</span>)}
    <Link href="/preview/login" onClick={onNavigate}>Switch workspace</Link>
  </nav>;
}

function Brand() {
  return <div className="brand"><div className="brand-line"><div className="brand-mark" aria-hidden="true">dyd<span>.</span></div><strong translate="no"><span className="sr-only">DYD </span>Attendance</strong></div><p>University of Kashmir</p></div>;
}

export function DashboardShell({ children, referenceDate, loading = false }: { children: React.ReactNode; referenceDate?: string; loading?: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (loading) return;
    document.documentElement.dataset.previewReady = "true";
    return () => { delete document.documentElement.dataset.previewReady; };
  }, [loading]);
  return <div className="app-shell">
    <a className="skip-link" href="#main">Skip to overview</a>
    <aside className="desktop-sidebar">
      <Brand />
      <div className="workspace-label">Coordinator</div>
      <Navigation />
      <div className="sidebar-bottom">
        <Separator />
        <div className="identity"><div className="identity-initials" aria-hidden="true">DC</div><div><strong>Demo Coordinator</strong><p>Preview · no sign-in</p></div></div>
      </div>
    </aside>
    <div className="workspace">
      <header className="topbar">
        <div className="breadcrumb">
          <div className="mobile-menu"><Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Open navigation"><Menu aria-hidden="true" /></Button></SheetTrigger>
            <SheetContent side="left"><SheetHeader><SheetTitle>DYD Attendance</SheetTitle><SheetDescription>Coordinator workspace. Fictional preview.</SheetDescription></SheetHeader><Navigation onNavigate={() => setOpen(false)} /></SheetContent>
          </Sheet></div>
          <span>Workspace</span><span aria-hidden="true" className="breadcrumb-slash">/</span><strong>Overview</strong>
        </div>
        <div className="topbar-meta"><Badge variant="secondary">Demo preview</Badge><Link href="/preview/login">Switch workspace</Link><span>Fictional data{referenceDate ? ` · ${formatDate(referenceDate)}` : ""}</span></div>
      </header>
      <main id="main" tabIndex={-1} aria-busy={loading || undefined} className="main-content">{children}</main>
      <footer className="workspace-footer"><span>Design Your Degree · University of Kashmir</span><span>{referenceDate ? `Preview date: ${formatDate(referenceDate)} · Asia/Kolkata` : "Fictional preview"}</span></footer>
    </div>
  </div>;
}
