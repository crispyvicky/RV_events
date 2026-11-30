"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Inbox,
  FileText,
  Briefcase,
  Images,
  Newspaper,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Plus,
} from "lucide-react";

const PIPELINE = ["draft", "sent", "accepted", "rejected", "expired"];
const PIPELINE_COLORS = {
  draft: "bg-stone-100 text-stone-700",
  sent: "bg-sky-100 text-sky-800",
  accepted: "bg-emerald-100 text-emerald-800",
  rejected: "bg-rose-100 text-rose-800",
  expired: "bg-amber-100 text-amber-900",
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [seedMsg, setSeedMsg] = useState("");
  const [seeding, setSeeding] = useState(false);

  async function load() {
    const res = await fetch("/api/dashboard");
    if (res.ok) setStats(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function seed() {
    setSeeding(true);
    setSeedMsg("Seeding…");
    const res = await fetch("/api/seed", { method: "POST" });
    const data = await res.json();
    setSeedMsg(data.message || data.error || "Done");
    setSeeding(false);
    load();
  }

  const cards = [
    {
      label: "Leads",
      value: stats?.leadsTotal ?? "—",
      href: "/admin/leads",
      icon: Inbox,
      tone: "from-teal-500/20 via-teal-400/5 to-transparent",
      iconBg: "bg-teal-100 text-teal-700",
      hint: "All enquiries",
    },
    {
      label: "New leads",
      value: stats?.leadsNew ?? "—",
      href: "/admin/leads",
      icon: Sparkles,
      tone: "from-amber-500/20 via-amber-400/5 to-transparent",
      iconBg: "bg-amber-100 text-amber-700",
      hint: "Needs attention",
    },
    {
      label: "Quotations",
      value: stats?.quotes?.total ?? "—",
      href: "/admin/quotations",
      icon: FileText,
      tone: "from-sky-500/20 via-sky-400/5 to-transparent",
      iconBg: "bg-sky-100 text-sky-700",
      hint: "All quotes",
    },
    {
      label: "Accepted",
      value: stats?.quotes?.accepted ?? "—",
      href: "/admin/quotations",
      icon: CheckCircle2,
      tone: "from-emerald-500/20 via-emerald-400/5 to-transparent",
      iconBg: "bg-emerald-100 text-emerald-700",
      hint: "Won deals",
    },
    {
      label: "Services",
      value: stats?.services ?? "—",
      href: "/admin/services",
      icon: Briefcase,
      tone: "from-violet-500/15 via-violet-400/5 to-transparent",
      iconBg: "bg-violet-100 text-violet-700",
      hint: "Live offerings",
    },
    {
      label: "Portfolio",
      value: stats?.projects ?? "—",
      href: "/admin/portfolio",
      icon: Images,
      tone: "from-rose-500/20 via-rose-400/5 to-transparent",
      iconBg: "bg-rose-100 text-rose-700",
      hint: "Showcased work",
    },
    {
      label: "Blogs",
      value: stats?.blogs ?? "—",
      href: "/admin/blogs",
      icon: Newspaper,
      tone: "from-orange-500/20 via-orange-400/5 to-transparent",
      iconBg: "bg-orange-100 text-orange-700",
      hint: "Published posts",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-700/80">
            Today at a glance
          </p>
          <h1 className="mt-2 font-display text-3xl text-stone-900 md:text-4xl">
            Dashboard
          </h1>
          <p className="mt-2 max-w-xl text-sm text-stone-500">
            Soft overview of leads, quotations, and content — built for quick moves.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/quotations/new"
            className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-stone-900/15 transition hover:-translate-y-0.5 hover:bg-stone-800"
          >
            <Plus size={15} />
            New quotation
          </Link>
          <button
            type="button"
            onClick={seed}
            disabled={seeding}
            className="inline-flex items-center gap-2 rounded-2xl border border-stone-200 bg-white/80 px-4 py-2.5 text-sm font-medium text-stone-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-stone-300 disabled:opacity-60"
          >
            <Sparkles size={15} className="text-amber-500" />
            {seeding ? "Seeding…" : "Seed defaults"}
          </button>
        </div>
      </div>

      {seedMsg && (
        <p className="rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
          {seedMsg}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={i === 0 ? "sm:col-span-2 xl:col-span-2" : ""}
            >
              <Link
                href={card.href}
                className="group relative block overflow-hidden rounded-[26px] border border-white/80 bg-white/75 p-5 shadow-[0_18px_50px_-28px_rgba(28,25,23,0.35)] backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(28,25,23,0.4)]"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.tone}`}
                />
                <div className="relative flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${card.iconBg}`}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 opacity-0 transition group-hover:opacity-100">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <p className="relative mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                  {card.label}
                </p>
                <p className="relative mt-2 font-display text-4xl tracking-tight text-stone-900">
                  {card.value}
                </p>
                <p className="relative mt-2 text-xs text-stone-500">{card.hint}</p>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {stats?.quotes && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="overflow-hidden rounded-[28px] border border-white/80 bg-white/75 p-6 shadow-[0_18px_50px_-28px_rgba(28,25,23,0.35)] backdrop-blur"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                Pipeline
              </p>
              <h2 className="mt-1 font-display text-2xl text-stone-900">Quote flow</h2>
            </div>
            <Link
              href="/admin/quotations"
              className="text-sm font-medium text-teal-700 hover:text-teal-900"
            >
              Open quotations →
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {PIPELINE.map((s) => (
              <span
                key={s}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium capitalize ${PIPELINE_COLORS[s]}`}
              >
                {s}
                <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-semibold">
                  {stats.quotes[s] || 0}
                </span>
              </span>
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
}
