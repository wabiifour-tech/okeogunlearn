"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./logo";
import { LogoutButton } from "./logout-button";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/free-cbt", label: "Free CBT Practice" },
  { href: "/memory-box", label: "Memory Box" },
  { href: "/jamb", label: "JAMB" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function userHome(role: string): { href: string; label: string } {
  if (role === "STUDENT") return { href: "/dashboard", label: "My Dashboard" };
  if (role === "INSTRUCTOR") return { href: "/instructor", label: "Instructor Studio" };
  return { href: "/admin", label: "Admin Console" };
}

export function SiteHeader({ phone1, user }: { phone1: string; user?: { firstName: string; role: string } | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const home = user ? userHome(user.role) : null;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                pathname === item.href ? "bg-navy/5 text-navy" : "text-slate-600 hover:text-navy"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <a href={`tel:${phone1.replace(/\s/g, "")}`} className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:text-navy">
            <Phone size={15} /> {phone1}
          </a>
          {user && home ? (
            <>
              <Link href={home.href} className="btn-primary !px-5 !py-2">{home.label}</Link>
              <LogoutButton className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-red-600" />
            </>
          ) : (
            <>
              <Link href="/login" className="btn-outline !px-4 !py-2">Login</Link>
              <Link href="/register" className="btn-primary !px-4 !py-2">Register</Link>
            </>
          )}
        </div>
        <button
          className="rounded-lg p-2 text-navy lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 pb-4 pt-3 lg:hidden">
          {user && home ? (
            <div className="mb-2 flex gap-2">
              <Link href={home.href} onClick={() => setOpen(false)} className="btn-primary flex-1">
                {home.label}
              </Link>
              <LogoutButton
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:border-red-200 hover:text-red-600"
              />
            </div>
          ) : (
            <div className="mb-2 flex gap-2">
              <Link href="/login" onClick={() => setOpen(false)} className="btn-outline flex-1 !py-2.5">Login</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="btn-primary flex-1 !py-2.5">Register</Link>
            </div>
          )}
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                pathname === item.href ? "bg-navy/5 text-navy" : "text-slate-600"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
