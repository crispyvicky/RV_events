import { SITE } from "./constants";

/** Digits-only WhatsApp / tel helpers shared by public UI + quotes */

export function phoneDigits(raw = SITE.phone) {
  return String(raw || "").replace(/\D/g, "");
}

export function phoneWithCountry(raw = SITE.phone) {
  const digits = phoneDigits(raw);
  if (!digits) return "919059814164";
  if (digits.length === 10) return `91${digits}`;
  if (digits.startsWith("91")) return digits;
  return digits;
}

export function telHref(raw = SITE.phone) {
  const d = phoneDigits(raw);
  return d ? `tel:+${phoneWithCountry(raw)}` : `tel:+919059814164`;
}

export function whatsappHref(prefill = "", raw = SITE.whatsapp || SITE.phone) {
  const base = `https://wa.me/${phoneWithCountry(raw)}`;
  if (!prefill) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}

export const DEFAULT_WHATSAPP_PREFILL =
  "Hi RV EVENTS — I'd like to enquire about planning an event.";
