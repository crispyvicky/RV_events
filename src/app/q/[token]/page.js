"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Download, MessageCircle } from "lucide-react";
import { formatINR } from "@/lib/quotes";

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

  if (loading) {
    return (
      <main className="min-h-screen bg-ink text-fog flex items-center justify-center px-6">
        <p className="text-sm tracking-[0.2em] uppercase text-stone">Loading quotation…</p>
      </main>
    );
  }

  if (error || !data?.quotation) {
    return (
      <main className="min-h-screen bg-ink text-fog flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-display text-2xl text-fog">Link unavailable</p>
          <p className="mt-3 text-sm text-stone">{error || "Quotation not found"}</p>
        </div>
      </main>
    );
  }

  const { quotation: q, company } = data;
  const pdfHref = q.pdfUrl || `/api/q/${token}/pdf`;
  const chatHref = q.chatUrl || "#";

  return (
    <main className="min-h-screen bg-ink text-fog">
      <header className="border-b border-line px-6 py-8 md:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] tracking-[0.28em] uppercase text-accent">
            {company?.name || "RV EVENTS"}
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-4xl text-fog tracking-wide">
            Quotation {q.quoteNumber}
          </h1>
          <p className="mt-3 text-sm text-stone max-w-xl">
            Prepared for {q.client?.name || "you"}
            {q.event?.type ? ` · ${q.event.type}` : ""}
            {q.client?.city ? ` · ${q.client.city}` : ""}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-10 md:px-10 md:py-14 space-y-10">
        <div className="flex flex-wrap gap-3">
          <a
            href={pdfHref}
            className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm text-ink hover:bg-accent-soft transition"
          >
            <Download size={16} />
            Download PDF
          </a>
          <a
            href={chatHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-line px-5 py-3 text-sm text-fog hover:border-accent transition"
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>

        <section>
          <p className="text-[11px] tracking-[0.2em] uppercase text-accent mb-4">Event details</p>
          <div className="grid gap-4 sm:grid-cols-2 border border-line p-5 md:p-6">
            <Meta label="Event" value={q.event?.type || "Custom"} />
            <Meta label="Date" value={q.event?.date || "—"} />
            <Meta label="Venue" value={q.event?.venue || "—"} />
            <Meta label="Guests" value={q.event?.guestCount || "—"} />
            {q.validityDate ? <Meta label="Valid until" value={q.validityDate} /> : null}
          </div>
        </section>

        <section>
          <p className="text-[11px] tracking-[0.2em] uppercase text-accent mb-4">
            Investment breakdown
          </p>
          <div className="border border-line overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="bg-ink-soft text-left">
                  <th className="px-4 py-3 font-normal tracking-[0.12em] uppercase text-[11px] text-fog-muted">
                    Description
                  </th>
                  <th className="px-4 py-3 font-normal tracking-[0.12em] uppercase text-[11px] text-fog-muted">
                    Qty
                  </th>
                  <th className="px-4 py-3 font-normal tracking-[0.12em] uppercase text-[11px] text-fog-muted text-right">
                    Rate
                  </th>
                  <th className="px-4 py-3 font-normal tracking-[0.12em] uppercase text-[11px] text-fog-muted text-right">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {(q.lineItems || []).map((item, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="px-4 py-3 text-fog">{item.description}</td>
                    <td className="px-4 py-3 text-stone whitespace-nowrap">
                      {item.qty} {item.unit}
                    </td>
                    <td className="px-4 py-3 text-stone text-right whitespace-nowrap">
                      {formatINR(item.rate)}
                    </td>
                    <td className="px-4 py-3 text-fog text-right whitespace-nowrap">
                      {formatINR(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="border border-line p-5 md:p-6 space-y-2 max-w-sm ml-auto">
          <TotalRow label="Subtotal" value={formatINR(q.subtotal)} />
          {Number(q.discount) > 0 ? (
            <TotalRow label="Discount" value={`- ${formatINR(q.discount)}`} muted />
          ) : null}
          <TotalRow label={`GST (${q.gstPercent || 18}%)`} value={formatINR(q.gst)} />
          <TotalRow label="CGST" value={formatINR(q.cgst)} muted />
          <TotalRow label="SGST" value={formatINR(q.sgst)} muted />
          <div className="border-t border-accent pt-3 mt-3 flex justify-between items-baseline">
            <span className="text-fog">Grand total</span>
            <span className="text-xl text-accent font-display">{formatINR(q.grandTotal)}</span>
          </div>
        </section>

        {q.notes ? (
          <section className="border border-line border-l-[3px] border-l-accent p-5 md:p-6 bg-ink-soft/40">
            <p className="text-[11px] tracking-[0.2em] uppercase text-accent mb-2">Notes</p>
            <p className="text-sm text-stone leading-relaxed whitespace-pre-wrap">{q.notes}</p>
          </section>
        ) : null}

        <footer className="pt-4 border-t border-line text-sm text-stone space-y-1">
          <p className="tracking-[0.18em] uppercase text-fog-muted text-[11px]">
            {company?.name || "RV EVENTS"}
          </p>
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

function Meta({ label, value }) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.16em] uppercase text-fog-muted">{label}</p>
      <p className="mt-1 text-fog">{value}</p>
    </div>
  );
}

function TotalRow({ label, value, muted }) {
  return (
    <div className="flex justify-between gap-6 text-sm">
      <span className={muted ? "text-stone" : "text-fog-muted"}>{label}</span>
      <span className={muted ? "text-stone" : "text-fog"}>{value}</span>
    </div>
  );
}
