"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Briefcase,
  Images,
  Inbox,
  FileText,
  Newspaper,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/services", label: "Services", icon: Briefcase },
  { href: "/admin/portfolio", label: "Portfolio", icon: Images },
  { href: "/admin/blogs", label: "Blogs", icon: Newspaper },
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/quotations", label: "Quotations", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminShell({ children, user }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add("admin-app");
    return () => document.body.classList.remove("admin-app");
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="admin-shell relative min-h-screen overflow-x-hidden bg-[#f7f4ee] text-stone-900">
      {/* Soft playful backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-amber-200/35 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-rose-200/25 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(28,25,23,0.06) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-[272px] shrink-0 p-4 md:block">
          <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-white/70 bg-white/70 p-5 shadow-[0_20px_60px_-30px_rgba(28,25,23,0.35)] backdrop-blur-xl">
            <Link href="/admin" className="group flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full border border-stone-300 bg-[#0A1628] shadow-lg shadow-stone-900/10 transition group-hover:scale-105">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/rv-monogram-metal.png?v=5"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </span>
              <span>
                <span className="block text-sm font-semibold tracking-[0.18em] text-stone-900">
                  RV EVENTS
                </span>
                <span className="mt-0.5 block text-[11px] italic text-stone-500">
                  Crafting Unforgettable Moments
                </span>
                <span className="mt-0.5 flex items-center gap-1 text-[10px] text-stone-400">
                  <Sparkles size={11} className="text-amber-500" />
                  Studio admin
                </span>
              </span>
            </Link>

            <nav className="mt-8 flex-1 space-y-1.5">
              {LINKS.map(({ href, label, icon: Icon }) => {
                const active =
                  href === "/admin" ? pathname === href : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-stone-900 text-white shadow-lg shadow-stone-900/20"
                        : "text-stone-600 hover:bg-white hover:text-stone-900 hover:shadow-sm"
                    }`}
                  >
                    {active && (
                      <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-300 to-teal-300" />
                    )}
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
                        active
                          ? "bg-white/15 text-white"
                          : "bg-stone-100 text-stone-500 group-hover:bg-teal-50 group-hover:text-teal-700"
                      }`}
                    >
                      <Icon size={15} />
                    </span>
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 space-y-3 border-t border-stone-200/80 pt-4">
              <Link
                href="/"
                target="_blank"
                className="flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-medium text-stone-500 transition hover:bg-white hover:text-stone-800"
              >
                <ExternalLink size={14} />
                View live site
              </Link>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/admin/login" })}
                className="flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-xs font-medium text-stone-500 transition hover:bg-rose-50 hover:text-rose-700"
              >
                <LogOut size={14} />
                Sign out
              </button>
              {user?.email && (
                <p className="truncate rounded-xl bg-stone-50 px-3 py-2 text-[11px] text-stone-500">
                  {user.email}
                </p>
              )}
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 px-3 pt-3 md:px-6 md:pt-4">
            <div className="flex items-center justify-between gap-3 rounded-[22px] border border-white/70 bg-white/75 px-4 py-3 shadow-[0_12px_40px_-24px_rgba(28,25,23,0.4)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100 text-stone-700 md:hidden"
                  onClick={() => setOpen((v) => !v)}
                  aria-label="Toggle menu"
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </button>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-stone-400">
                    Control room
                  </p>
                  <p className="hidden text-[11px] italic text-stone-500 sm:block">
                    Crafting Unforgettable Moments
                  </p>
                  <p className="text-sm font-semibold text-stone-900 md:hidden">RV EVENTS</p>
                </div>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-stone-800"
              >
                <ExternalLink size={13} />
                View site
              </Link>
            </div>

            {/* Mobile nav drawer */}
            {open && (
              <div className="mt-2 rounded-[22px] border border-white/70 bg-white/90 p-3 shadow-xl backdrop-blur-xl md:hidden">
                <nav className="grid grid-cols-2 gap-2">
                  {LINKS.map(({ href, label, icon: Icon }) => {
                    const active =
                      href === "/admin"
                        ? pathname === href
                        : pathname.startsWith(href);
                    return (
                      <Link
                        key={href}
                        href={href}
                        className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm ${
                          active
                            ? "bg-stone-900 text-white"
                            : "bg-stone-50 text-stone-700"
                        }`}
                      >
                        <Icon size={14} />
                        {label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            )}
          </header>

          <div className="flex-1 p-4 md:p-6 lg:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
