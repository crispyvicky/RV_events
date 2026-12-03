"use client";

import { useEffect, useState } from "react";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    companyName: "RV EVENTS",
    email: "maha@rvevents.co",
    phone: "+91 90598 14164",
    whatsapp: "+91 90598 14164",
    address: "Hyderabad & Kakinada, India",
    gstPercent: 18,
    quotePrefix: "RVQ",
    cities: "Hyderabad, Kakinada",
  });
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (!d.settings) return;
        setForm({
          companyName: d.settings.companyName || "",
          email: d.settings.email || "",
          phone: d.settings.phone || "",
          whatsapp: d.settings.whatsapp || d.settings.phone || "",
          address: d.settings.address || "",
          gstPercent: d.settings.gstPercent || 18,
          quotePrefix: d.settings.quotePrefix || "RVQ",
          cities: (d.settings.cities || []).join(", "),
        });
      });
  }, []);

  function update(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        gstPercent: Number(form.gstPercent),
        cities: form.cities
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      }),
    });
    const data = await res.json();
    setMessage(res.ok ? "Settings saved" : data.error || "Failed");
    setSaving(false);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Settings</h1>
        <p className="mt-1 text-sm text-stone-500">
          Company profile, WhatsApp line, and quotation defaults stored in MongoDB.
        </p>
      </div>
      <form
        onSubmit={save}
        className="space-y-4 rounded-[24px] border border-white/80 bg-white/80 p-6 shadow-[0_20px_60px_-36px_rgba(28,25,23,0.4)] backdrop-blur"
      >
        {[
          ["companyName", "Company name"],
          ["email", "Email"],
          ["phone", "Phone"],
          ["whatsapp", "WhatsApp number"],
          ["address", "Address"],
          ["quotePrefix", "Quote number prefix"],
          ["gstPercent", "Default GST %"],
          ["cities", "Cities (comma separated)"],
        ].map(([name, label]) => (
          <div key={name}>
            <label className="admin-label">{label}</label>
            <input
              className="admin-input"
              name={name}
              value={form[name]}
              onChange={update}
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={saving}
          className="rounded-2xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800 disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save settings"}
        </button>
        {message && <p className="text-sm text-stone-600">{message}</p>}
      </form>
    </div>
  );
}
