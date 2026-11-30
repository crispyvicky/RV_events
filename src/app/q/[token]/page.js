"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Download, MessageCircle } from "lucide-react";
import { formatINR } from "@/lib/quotes";
import { themeForEventType } from "@/lib/quoteThemes";

export default function PublicQuotePage() {
  const params = useParams();
  const token = params?.token;
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    fetch(`/api/q/${token}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.error) setError(d.error);
        else setData(d);
      })
      .catch((e) => setError(e.message || "Failed to load quotation"))
      .finally(() => setLoading(false));
  }, [token]);

  const theme = useMemo(
    () => themeForEventType(data?.quotation?.event?.type || "Custom"),
    [data?.quotation?.event?.type]
  );

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-6">
        <p className="text-sm uppercase tracking-[0.2em] text-[#6E6358]">Loading quotation…</p>
      </main>
    );
  }

  if (error || !data?.quotation) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-6">
        <div className="text-center">
          <p className="font-display text-2xl text-[#1F1A14]">Link unavailable</p>
          <p className="mt-3 text-sm text-[#6E6358]">{error || "Quotation not found"}</p>
        </div>
      </main>
    );
  }

  const { quotation: q, company } = data;
  const pdfHref = q.pdfUrl || `/api/q/${token}/pdf`;
  const chatHref = q.chatUrl || "#";
  const w = theme.web;

  return (
    <main className={`min-h-screen ${w.bg} ${w.text}`}>
      <header
        className={`relative overflow-hidden px-6 py-10 md:px-10 ${
          theme.headerMode === "dark" ? "text-[#F3F0EB]" : ""
        }`}
        style={{
          background:
            theme.headerMode === "dark"
              ? theme.headerBg
              : `linear-gradient(180deg, ${theme.pageBg} 0%, ${theme.cardBg} 100%)`,
        }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div
            className="absolute -left-8 -top-8 h-36 w-36 rounded-full blur-2xl"
            style={{ background: theme.blush }}
          />
          <div
            className="absolute -right-10 top-0 h-40 w-40 rounded-full blur-2xl"
            style={{ background: theme.leaf }}
          />
        </div>
        <div className="relative mx-auto max-w-3xl text-center">
          <p
            className="text-[11px] uppercase tracking-[0.28em]"
            style={{ color: theme.headerMode === "dark" ? theme.brandSoft : theme.accentDeep }}
          >
            {company?.name || "RV EVENTS"} · {theme.label}
          </p>
          <h1
            className="mt-3 font-display text-3xl tracking-wide md:text-4xl"
            style={{ color: theme.headerMode === "dark" ? theme.brandSoft : theme.ink }}
          >
            Quotation {q.quoteNumber}
          </h1>
          <p
            className="mx-auto mt-3 max-w-xl text-sm"
            style={{ color: theme.headerMode === "dark" ? "#C8C2B8" : theme.muted }}
          >
            Prepared for {q.client?.name || "you"}
            {q.event?.type ? ` · ${q.event.type}` : ""}
            {q.client?.city ? ` · ${q.client.city}` : ""}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-10 px-6 py-10 md:px-10 md:py-14">
        <div className="flex flex-wrap gap-3">
          <a
            href={pdfHref}
            className={`inline-flex items-center gap-2 px-5 py-3 text-sm text-white transition hover:opacity-90 ${w.accentBg}`}
          >
            <Download size={16} />
            Download PDF
          </a>
          <a
            href={chatHref}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 border px-5 py-3 text-sm transition hover:opacity-80 ${w.border}`}
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>

        <section className={`grid gap-4 border p-5 sm:grid-cols-2 md:p-6 ${w.card}`}>
          <Meta label="Event" value={q.event?.type || "Custom"} mutedClass={w.muted} />
          <Meta label="Date" value={q.event?.date || "—"} mutedClass={w.muted} />
          <Meta label="Venue" value={q.event?.venue || "—"} mutedClass={w.muted} />
          <Meta label="Guests" value={q.event?.guestCount || "—"} mutedClass={w.muted} />
          {q.validityDate ? (
            <Meta label="Valid until" value={q.validityDate} mutedClass={w.muted} />
          ) : null}
        </section>

        <section>
          <p className={`mb-4 text-[11px] uppercase tracking-[0.2em] ${w.accent}`}>
            Investment breakdown
          </p>
          <div className={`overflow-x-auto border ${w.border}`}>
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className={`text-left ${w.tableHead}`}>
                  <th className="px-4 py-3 text-[11px] font-normal uppercase tracking-[0.12em]">
                    Description
                  </th>
                  <th className="px-4 py-3 text-[11px] font-normal uppercase tracking-[0.12em]">
                    Qty
                  </th>
                  <th className="px-4 py-3 text-right text-[11px] font-normal uppercase tracking-[0.12em]">
                    Rate
                  </th>
                  <th className="px-4 py-3 text-right text-[11px] font-normal uppercase tracking-[0.12em]">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {(q.lineItems || []).map((item, i) => (
                  <tr key={i} className={`border-t bg-white/70 ${w.border}`}>
                    <td className="px-4 py-3">{item.description}</td>
                    <td className={`whitespace-nowrap px-4 py-3 ${w.muted}`}>
                      {item.qty} {item.unit}
                    </td>
                    <td className={`whitespace-nowrap px-4 py-3 text-right ${w.muted}`}>
                      {formatINR(item.rate)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      {formatINR(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={`ml-auto max-w-sm space-y-2 border p-5 md:p-6 ${w.card}`}>
          <TotalRow label="Subtotal" value={formatINR(q.subtotal)} mutedClass={w.muted} />
          {Number(q.discount) > 0 ? (
            <TotalRow
              label="Discount"
              value={`- ${formatINR(q.discount)}`}
              muted
              mutedClass={w.muted}
            />
          ) : null}
          <TotalRow
            label={`GST (${q.gstPercent || 18}%)`}
            value={formatINR(q.gst)}
            mutedClass={w.muted}
          />
          <TotalRow label="CGST" value={formatINR(q.cgst)} muted mutedClass={w.muted} />
          <TotalRow label="SGST" value={formatINR(q.sgst)} muted mutedClass={w.muted} />
          <div
            className="mt-3 flex items-baseline justify-between border-t pt-3"
            style={{ borderColor: theme.accent }}
          >
            <span>Grand total</span>
            <span className="font-display text-xl" style={{ color: theme.accentDeep }}>
              {formatINR(q.grandTotal)}
            </span>
          </div>
        </section>

        {q.notes ? (
          <section className={`border p-5 md:p-6 ${w.card}`}>
            <p className={`mb-2 text-[11px] uppercase tracking-[0.2em] ${w.accent}`}>Notes</p>
            <p className={`whitespace-pre-wrap text-sm leading-relaxed ${w.muted}`}>{q.notes}</p>
          </section>
        ) : null}

        <footer className={`space-y-1 border-t pt-4 text-sm ${w.border} ${w.muted}`}>
          <p className="text-[11px] uppercase tracking-[0.18em]">{company?.name || "RV EVENTS"}</p>
          <p>{company?.address || "Hyderabad & Kakinada"}</p>
          <p>
            {company?.email || "maha@rvevents.co"}
            {company?.phone ? ` · ${company.phone}` : ""}
          </p>
        </footer>
      </div>
    </main>
  );
}

function Meta({ label, value, mutedClass }) {
  return (
    <div>
      <p className={`text-[10px] uppercase tracking-[0.16em] ${mutedClass}`}>{label}</p>
      <p className="mt-1">{value}</p>
    </div>
  );
}

function TotalRow({ label, value, muted, mutedClass }) {
  return (
    <div className="flex justify-between gap-6 text-sm">
      <span className={muted ? mutedClass : mutedClass}>{label}</span>
      <span className={muted ? mutedClass : ""}>{value}</span>
    </div>
  );
}
