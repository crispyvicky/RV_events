"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EVENT_TYPES, QUOTE_STATUSES, SITE } from "@/lib/constants";
import { calcLineAmount, calcQuoteTotals, formatINR } from "@/lib/quotes";
import { catalogForEventType, DEFAULT_QUOTE_NOTES } from "@/lib/quoteTemplates";
import CatalogSuggest from "@/components/admin/CatalogSuggest";
import QuoteSendActions from "@/components/admin/QuoteSendActions";

const blankLine = { description: "", qty: 1, unit: "package", rate: 0, isCustom: false };

function FieldHint({ children }) {
  return <p className="mt-1 text-[11px] leading-snug text-zinc-400">{children}</p>;
}

export default function QuoteForm({ initial, leadId }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    status: initial?.status || "draft",
    leadId: initial?.leadId || leadId || "",
    client: {
      name: initial?.client?.name || "",
      email: initial?.client?.email || "",
      phone: initial?.client?.phone || "",
      city: initial?.client?.city || "Hyderabad",
    },
    event: {
      type: initial?.event?.type || "Wedding",
      date: initial?.event?.date || "",
      venue: initial?.event?.venue || "",
      guestCount: initial?.event?.guestCount || "",
    },
    lineItems: initial?.lineItems?.length
      ? initial.lineItems.map((l) => ({ ...blankLine, ...l, isCustom: Boolean(l.isCustom) }))
      : [{ ...blankLine }],
    gstPercent: initial?.gstPercent ?? 18,
    discount: initial?.discount ?? 0,
    validityDate: initial?.validityDate || "",
    notes: initial?.notes || DEFAULT_QUOTE_NOTES,
  });

  useEffect(() => {
    if (leadId && !initial) {
      fetch("/api/leads")
        .then((r) => r.json())
        .then((d) => {
          const lead = (d.leads || []).find((l) => l.id === leadId);
          if (!lead) return;
          setForm((prev) => ({
            ...prev,
            leadId,
            client: {
              name: lead.name || "",
              email: lead.email || "",
              phone: lead.phone || "",
              city: lead.city || "Hyderabad",
            },
            event: {
              type: lead.eventType || "Custom",
              date: lead.eventDate || "",
              venue: "",
              guestCount: lead.guestCount || "",
            },
            notes: lead.message || DEFAULT_QUOTE_NOTES,
          }));
        })
        .catch(() => {});
    }
  }, [leadId, initial]);

  const catalog = useMemo(
    () => catalogForEventType(form.event.type),
    [form.event.type]
  );

  const totals = useMemo(
    () => calcQuoteTotals(form.lineItems, form.gstPercent, form.discount),
    [form.lineItems, form.gstPercent, form.discount]
  );

  function setClient(key, value) {
    setForm((p) => ({ ...p, client: { ...p.client, [key]: value } }));
  }
  function setEvent(key, value) {
    setForm((p) => ({ ...p, event: { ...p.event, [key]: value } }));
  }
  function setLine(i, patch) {
    setForm((p) => {
      const lineItems = [...p.lineItems];
      const next = { ...lineItems[i], ...patch };
      next.amount = calcLineAmount(next.qty, next.rate);
      lineItems[i] = next;
      return { ...p, lineItems };
    });
  }
  function addLine() {
    setForm((p) => ({ ...p, lineItems: [...p.lineItems, { ...blankLine }] }));
  }
  function removeLine(i) {
    setForm((p) => ({
      ...p,
      lineItems: p.lineItems.length <= 1 ? [{ ...blankLine }] : p.lineItems.filter((_, idx) => idx !== i),
    }));
  }

  function onCatalogPick(i, item) {
    if (item.custom) {
      setLine(i, { description: item.description, isCustom: true });
      return;
    }
    setLine(i, {
      description: item.description,
      unit: item.unit || "package",
      rate: item.rate ?? 0,
      isCustom: false,
    });
  }

  async function save(e) {
    e.preventDefault();
    setMessage("");
    setSaving(true);
    const payload = {
      ...form,
      ...totals,
      lineItems: form.lineItems.map(({ isCustom, ...rest }) => rest),
      guestCount: form.event.guestCount,
    };
    const method = initial?.id ? "PUT" : "POST";
    const body = initial?.id ? { ...payload, id: initial.id } : payload;
    try {
      const res = await fetch("/api/quotations", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Save failed — is MongoDB configured?");
        return;
      }
      if (initial?.id) {
        setMessage("Quotation updated");
      } else {
        router.push(`/admin/quotations/${data.id}`);
      }
    } catch (err) {
      setMessage(err.message || "Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="mx-auto max-w-5xl space-y-8 pb-16">
      {/* Live total header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/admin/quotations" className="mb-2 inline-flex text-sm text-zinc-500 hover:text-zinc-800">
            ← Back to quotations
          </Link>
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">RV EVENTS</p>
          <h2 className="mt-1 text-xl font-semibold text-zinc-900 sm:text-2xl">
            {initial?.quoteNumber || "New quotation"}
          </h2>
          <p className="text-sm text-zinc-500">Build a refined estimate with GST & catalog suggestions.</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Total amount</p>
          <p className="text-3xl font-bold tabular-nums text-zinc-900 sm:text-4xl">
            {formatINR(totals.grandTotal)}
          </p>
          {totals.discount > 0 && (
            <p className="text-sm font-medium text-emerald-600">
              Includes {formatINR(totals.discount)} discount
            </p>
          )}
        </div>
      </div>

      {/* Status + validity */}
      <div className="grid gap-5 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm md:grid-cols-2">
        <div>
          <label className="admin-label">Status</label>
          <select
            className="admin-input"
            value={form.status}
            onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
          >
            {QUOTE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <FieldHint>Draft stays internal. Mark sent after sharing with the client.</FieldHint>
        </div>
        <div>
          <label className="admin-label">Valid until</label>
          <input
            className="admin-input"
            type="date"
            value={form.validityDate || ""}
            onChange={(e) => setForm((p) => ({ ...p, validityDate: e.target.value }))}
          />
          <FieldHint>Quote expiry date shown on the PDF.</FieldHint>
        </div>
      </div>

      {/* Client */}
      <div className="grid gap-5 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm md:grid-cols-2">
        <h3 className="md:col-span-2 text-sm font-semibold uppercase tracking-wide text-zinc-700">
          Client
        </h3>
        <div>
          <label className="admin-label">Client name</label>
          <input
            className="admin-input"
            required
            placeholder="e.g. Mr. Rajesh Kumar"
            value={form.client.name}
            onChange={(e) => setClient("name", e.target.value)}
          />
          <FieldHint>Primary contact name on the quotation.</FieldHint>
        </div>
        <div>
          <label className="admin-label">Phone</label>
          <input
            className="admin-input"
            required
            type="tel"
            placeholder="e.g. 9059814164"
            value={form.client.phone}
            onChange={(e) => setClient("phone", e.target.value)}
          />
          <FieldHint>WhatsApp-ready mobile number preferred.</FieldHint>
        </div>
        <div>
          <label className="admin-label">Email</label>
          <input
            className="admin-input"
            type="email"
            placeholder="e.g. client@example.com"
            value={form.client.email}
            onChange={(e) => setClient("email", e.target.value)}
          />
          <FieldHint>Needed to email the quotation PDF.</FieldHint>
        </div>
        <div>
          <label className="admin-label">City</label>
          <select
            className="admin-input"
            value={form.client.city}
            onChange={(e) => setClient("city", e.target.value)}
          >
            {SITE.cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
            <option>Other</option>
          </select>
          <FieldHint>Service city for logistics & GST context.</FieldHint>
        </div>
      </div>

      {/* Event */}
      <div className="grid gap-5 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm md:grid-cols-2">
        <h3 className="md:col-span-2 text-sm font-semibold uppercase tracking-wide text-zinc-700">
          Event
        </h3>
        <div>
          <label className="admin-label">Event type</label>
          <select
            className="admin-input"
            value={form.event.type}
            onChange={(e) => setEvent("type", e.target.value)}
          >
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <FieldHint>Line-item catalog suggestions update with this type.</FieldHint>
        </div>
        <div>
          <label className="admin-label">Event date</label>
          <input
            className="admin-input"
            type="date"
            value={form.event.date || ""}
            onChange={(e) => setEvent("date", e.target.value)}
          />
          <FieldHint>Main event day for planning & vendor timelines.</FieldHint>
        </div>
        <div>
          <label className="admin-label">Venue</label>
          <input
            className="admin-input"
            placeholder="e.g. Taj Krishna, Hyderabad"
            value={form.event.venue}
            onChange={(e) => setEvent("venue", e.target.value)}
          />
          <FieldHint>Venue name or location for the production plan.</FieldHint>
        </div>
        <div>
          <label className="admin-label">Guests</label>
          <input
            className="admin-input"
            type="number"
            min="0"
            placeholder="e.g. 250"
            value={form.event.guestCount || ""}
            onChange={(e) => setEvent("guestCount", e.target.value)}
          />
          <FieldHint>Approximate headcount — helps size hospitality lines.</FieldHint>
        </div>
      </div>

      {/* Line items */}
      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-xl border-b border-zinc-100 bg-zinc-50 px-5 py-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-700">Line items</h3>
            <p className="mt-0.5 text-xs text-zinc-500">
              Suggestions for <span className="font-medium text-zinc-700">{form.event.type}</span> — pick
              from catalog or mark custom.
            </p>
          </div>
          <p className="text-sm font-semibold text-zinc-600">
            Subtotal: {formatINR(totals.subtotal)}
          </p>
        </div>

        <div className="hidden grid-cols-[minmax(0,2.4fr)_0.55fr_0.7fr_0.85fr_0.85fr_auto] gap-3 border-b border-zinc-100 px-5 py-2 text-[10px] font-bold uppercase tracking-wide text-zinc-400 md:grid">
          <span>Description</span>
          <span className="text-center">Qty</span>
          <span className="text-center">Unit</span>
          <span className="text-right">Rate (₹)</span>
          <span className="text-right">Amount</span>
          <span />
        </div>

        <div className="space-y-4 p-4 md:p-5">
          {form.lineItems.map((line, i) => (
            <div
              key={i}
              className="grid gap-3 rounded-lg border border-transparent p-2 hover:border-zinc-100 hover:bg-zinc-50/60 md:grid-cols-[minmax(0,2.4fr)_0.55fr_0.7fr_0.85fr_0.85fr_auto] md:items-start"
            >
              <div className="space-y-2">
                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-zinc-400">
                  <input
                    type="checkbox"
                    className="rounded border-zinc-300"
                    checked={Boolean(line.isCustom)}
                    onChange={(e) => setLine(i, { isCustom: e.target.checked })}
                  />
                  Custom item
                </label>
                {line.isCustom ? (
                  <input
                    className="admin-input"
                    placeholder="Enter custom description…"
                    value={line.description}
                    onChange={(e) => setLine(i, { description: e.target.value })}
                    required
                  />
                ) : (
                  <CatalogSuggest
                    options={catalog}
                    value={line.description}
                    onSelect={(item) => onCatalogPick(i, item)}
                    placeholder={`Select ${form.event.type.toLowerCase()} item…`}
                  />
                )}
              </div>

              <div>
                <label className="admin-label md:hidden">Qty</label>
                <input
                  className="admin-input text-center font-mono"
                  type="number"
                  min="0"
                  step="any"
                  value={line.qty}
                  onChange={(e) => setLine(i, { qty: e.target.value })}
                  onWheel={(e) => e.currentTarget.blur()}
                />
              </div>
              <div>
                <label className="admin-label md:hidden">Unit</label>
                <input
                  className="admin-input text-center"
                  placeholder="package"
                  value={line.unit}
                  onChange={(e) => setLine(i, { unit: e.target.value })}
                />
              </div>
              <div>
                <label className="admin-label md:hidden">Rate (₹)</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
                    ₹
                  </span>
                  <input
                    className="admin-input pl-6 text-right font-mono"
                    type="number"
                    min="0"
                    step="any"
                    value={line.rate}
                    onChange={(e) => setLine(i, { rate: e.target.value })}
                    onWheel={(e) => e.currentTarget.blur()}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 md:justify-end md:pt-7">
                <span className="text-sm font-bold tabular-nums text-zinc-800">
                  {formatINR(calcLineAmount(line.qty, line.rate))}
                </span>
                <button
                  type="button"
                  className="text-sm text-zinc-400 hover:text-red-600 md:ml-1"
                  onClick={() => removeLine(i)}
                  title="Remove line"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addLine}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-300 px-3 py-3 text-sm font-semibold text-zinc-600 transition hover:border-zinc-400 hover:bg-zinc-50"
          >
            + Add line item
          </button>
        </div>
      </div>

      {/* Notes + Final costing */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
          <label className="admin-label">Notes & terms</label>
          <textarea
            className="admin-input min-h-[12rem] resize-y bg-zinc-50 focus:bg-white"
            rows={8}
            value={form.notes}
            onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
            placeholder="Payment terms, inclusions, exclusions…"
          />
          <FieldHint>Shown on the PDF under the totals.</FieldHint>
        </div>

        <div className="flex flex-col justify-between rounded-xl bg-zinc-900 p-6 text-white shadow-lg">
          <div>
            <h3 className="text-xl font-bold">Final costing</h3>
            <p className="mt-1 text-sm text-zinc-400">Adjust discount and GST — totals update live.</p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">Subtotal</span>
              <span className="font-mono font-semibold">{formatINR(totals.subtotal)}</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <label className="text-sm font-bold text-amber-400">Discount (₹)</label>
              <input
                type="number"
                min="0"
                step="any"
                value={form.discount}
                onChange={(e) => setForm((p) => ({ ...p, discount: e.target.value }))}
                onWheel={(e) => e.currentTarget.blur()}
                className="w-28 rounded bg-white p-1.5 text-center font-bold text-zinc-900 outline-none ring-amber-400 focus:ring-2 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <label className="text-sm font-bold text-sky-400">GST (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                step="any"
                value={form.gstPercent}
                onChange={(e) => setForm((p) => ({ ...p, gstPercent: e.target.value }))}
                onWheel={(e) => e.currentTarget.blur()}
                className="w-20 rounded bg-white p-1.5 text-center font-bold text-zinc-900 outline-none ring-sky-400 focus:ring-2 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>

            {Number(form.gstPercent) > 0 && (
              <>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">GST amount</span>
                  <span className="font-mono font-semibold text-sky-200">
                    + {formatINR(totals.gst)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>CGST {formatINR(totals.cgst)}</span>
                  <span>SGST {formatINR(totals.sgst)}</span>
                </div>
              </>
            )}
          </div>

          <div className="mt-6 border-t border-zinc-700 pt-4 text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">Grand total</p>
            <p className="mt-1 text-4xl font-bold tabular-nums">{formatINR(totals.grandTotal)}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Link
          href="/admin/quotations"
          className="rounded-lg px-5 py-2.5 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
        >
          Cancel
        </Link>
        {initial?.id && (
          <a
            href={`/api/quotations/${initial.id}/pdf`}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
          >
            Download PDF
          </a>
        )}
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60"
        >
          {saving ? "Saving…" : initial?.id ? "Save quotation" : "Create quotation"}
        </button>
        {message && <span className="w-full text-right text-sm text-zinc-600 md:w-auto">{message}</span>}
      </div>

      {initial?.id && (
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-zinc-500">
            Send to client
          </p>
          <QuoteSendActions
            quote={{
              id: initial.id,
              quoteNumber: initial.quoteNumber,
              shareToken: initial.shareToken,
              client: form.client,
              event: form.event,
              lineItems: form.lineItems.map((l) => ({
                ...l,
                amount: calcLineAmount(l.qty, l.rate),
              })),
              subtotal: totals.subtotal,
              discount: totals.discount,
              gst: totals.gst,
              grandTotal: totals.grandTotal,
              notes: form.notes,
            }}
          />
        </div>
      )}
    </form>
  );
}
