"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award, BarChart3, BookMarked, BookOpen, CalendarDays, ClipboardList, GraduationCap,
  Home, LayoutDashboard, LogOut, Medal, Menu, MessageSquareWarning, Settings, Trophy, Users, Wallet, X,
} from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { LogoMark } from "@/components/logo";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/dashboard/courses", label: "My Courses", icon: BookOpen },
  { href: "/dashboard/payments", label: "Payments", icon: Wallet },
  { href: "/dashboard/live-classes", label: "Live Classes", icon: CalendarDays },
  { href: "/dashboard/results", label: "CBT Results", icon: ClipboardList },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/dashboard/achievements", label: "Achievements", icon: Medal },
  { href: "/dashboard/bookmarks", label: "Bookmarks", icon: BookMarked },
  { href: "/dashboard/mistake-bank", label: "Mistake Bank", icon: MessageSquareWarning },
  { href: "/dashboard/certificates", label: "Certificates", icon: Award },
  { href: "/dashboard/notifications", label: "Notifications", icon: LayoutDashboard },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function DashboardShell({
  children,
  userName,
  regId,
  unread,
}: {
  children: React.ReactNode;
  userName: string;
  regId: string;
  unread: number;
}) {
  const pathname = usePathname();

  const nav = (
    <nav className="space-y-1">
      {NAV.map((item) => {
        const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
              active ? "bg-navy text-white" : "text-slate-600 hover:bg-slate-100 hover:text-navy"
            }`}
          >
            <span className="flex items-center gap-3">
              <item.icon size={17} className={active ? "text-teal-brand" : "text-slate-400"} />
              {item.label}
            </span>
            {item.href === "/dashboard/notifications" && unread > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 text-[11px] font-bold text-navy">{unread}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[260px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden border-r border-slate-200 bg-white lg:flex lg:h-screen lg:flex-col lg:sticky lg:top-0">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4">
          <LogoMark size={32} />
          <div>
            <p className="font-display text-sm font-extrabold text-navy">OKE OGUN LEARN<span className="text-brand-green">.</span></p>
            <p className="text-[10px] uppercase tracking-widest text-slate-400">Student portal</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-4">{nav}</div>
        <div className="border-t border-slate-100 p-4">
          <p className="text-sm font-semibold text-navy">{userName}</p>
          <p className="font-mono text-xs text-slate-400">{regId}</p>
          <form action={logoutAction}>
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:border-red-200 hover:text-red-600">
              <LogOut size={15} /> Log out
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden">
        <details className="group sticky top-0 z-40 border-b border-slate-200 bg-white">
          <summary className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2.5">
              <LogoMark size={30} />
              <div>
                <p className="font-display text-sm font-extrabold text-navy">Student portal</p>
                <p className="font-mono text-[10px] text-slate-400">{regId}</p>
              </div>
            </div>
            <Menu size={22} className="text-navy group-open:hidden" />
            <X size={22} className="hidden text-navy group-open:block" />
          </summary>
          <div className="max-h-[70vh] overflow-y-auto border-t border-slate-100 px-3 py-3">
            {nav}
            <form action={logoutAction} className="mt-3 px-1">
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:border-red-200 hover:text-red-600">
                <LogOut size={15} /> Log out
              </button>
            </form>
          </div>
        </details>
      </div>

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
    </div>
  );
}

export function InstructorShell({
  children,
  userName,
  role,
}: {
  children: React.ReactNode;
  userName: string;
  role: string;
}) {
  const pathname = usePathname();

  const NAV = [
    { href: "/instructor", label: "Overview", icon: LayoutDashboard },
    { href: "/instructor/courses", label: "Course Content", icon: BookOpen },
    { href: "/instructor/live-classes", label: "Live Classes", icon: CalendarDays },
    { href: "/instructor/assignments", label: "Assignments & Grading", icon: ClipboardList },
    { href: "/instructor/analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-slate-200 bg-navy text-white lg:flex lg:h-screen lg:flex-col lg:sticky lg:top-0">
        <div className="flex items-center gap-2.5 border-b border-white/10 px-5 py-4">
          <LogoMark size={32} />
          <div>
            <p className="font-display text-sm font-extrabold">OKE OGUN LEARN<span className="text-brand-green">.</span></p>
            <p className="text-[10px] uppercase tracking-widest text-white/40">Instructor studio · {role}</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV.map((item) => {
            const active = item.href === "/instructor" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon size={17} className={active ? "text-teal-brand" : "text-white/40"} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="text-sm font-semibold">{userName}</p>
          <form action={logoutAction}>
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-sm font-medium text-white/80 hover:border-red-300 hover:text-red-300">
              <LogOut size={15} /> Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="lg:hidden">
        <details className="group sticky top-0 z-40 border-b border-slate-200 bg-navy text-white">
          <summary className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2.5">
              <LogoMark size={30} />
              <p className="font-display text-sm font-extrabold">Instructor studio</p>
            </div>
            <Menu size={22} className="group-open:hidden" />
            <X size={22} className="hidden group-open:block" />
          </summary>
          <nav className="max-h-[70vh] overflow-y-auto border-t border-white/10 px-3 py-3">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10">
                <item.icon size={17} className="text-white/40" />
                {item.label}
              </Link>
            ))}
            <form action={logoutAction} className="mt-3 px-1">
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-sm font-medium text-white/80">
                <LogOut size={15} /> Log out
              </button>
            </form>
          </nav>
        </details>
      </div>

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
    </div>
  );
}

export function AdminShell({
  children,
  userName,
  role,
}: {
  children: React.ReactNode;
  userName: string;
  role: string;
}) {
  const pathname = usePathname();

  const NAV = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/students", label: "Students", icon: GraduationCap },
    { href: "/admin/staff", label: "Staff & Instructors", icon: Users },
    { href: "/admin/payments", label: "Payments", icon: Wallet },
    { href: "/admin/courses", label: "Courses", icon: BookOpen },
    { href: "/admin/certificates", label: "Certificates", icon: Award },
    { href: "/admin/questions", label: "Question Bank", icon: ClipboardList },
    { href: "/admin/memory-box", label: "Memory Box", icon: BookMarked },
    { href: "/admin/announcements", label: "Announcements", icon: CalendarDays },
    { href: "/admin/sessions", label: "Sessions & Years", icon: CalendarDays },
    { href: "/admin/audit", label: "Audit Logs", icon: ClipboardList },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-slate-200 bg-navy text-white lg:flex lg:h-screen lg:flex-col lg:sticky lg:top-0">
        <div className="flex items-center gap-2.5 border-b border-white/10 px-5 py-4">
          <LogoMark size={32} />
          <div>
            <p className="font-display text-sm font-extrabold">OKE OGUN LEARN<span className="text-brand-green">.</span></p>
            <p className="text-[10px] uppercase tracking-widest text-white/40">Admin console · {role}</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV.map((item) => {
            const active = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon size={17} className={active ? "text-teal-brand" : "text-white/40"} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="text-sm font-semibold">{userName}</p>
          <form action={logoutAction}>
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-sm font-medium text-white/80 hover:border-red-300 hover:text-red-300">
              <LogOut size={15} /> Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="lg:hidden">
        <details className="group sticky top-0 z-40 border-b border-slate-200 bg-navy text-white">
          <summary className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2.5">
              <LogoMark size={30} />
              <p className="font-display text-sm font-extrabold">Admin console · {role}</p>
            </div>
            <Menu size={22} className="group-open:hidden" />
            <X size={22} className="hidden group-open:block" />
          </summary>
          <nav className="max-h-[70vh] overflow-y-auto border-t border-white/10 px-3 py-3">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10">
                <item.icon size={17} className="text-white/40" />
                {item.label}
              </Link>
            ))}
            <form action={logoutAction} className="mt-3 px-1">
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-sm font-medium text-white/80">
                <LogOut size={15} /> Log out
              </button>
            </form>
          </nav>
        </details>
      </div>

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
    </div>
  );
}
