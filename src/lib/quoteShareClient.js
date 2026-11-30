import { SITE } from "./constants";

/** Client-safe URL helpers (no Node crypto) */

export function siteBaseUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || SITE.url || "https://www.rvevents.co").replace(
    /\/$/,
    ""
  );
}

export function clientQuoteUrl(shareToken) {
  if (!shareToken) return "";
  return `${siteBaseUrl()}/q/${shareToken}`;
}

export function clientQuotePdfUrl(shareToken) {
  if (!shareToken) return "";
  return `${siteBaseUrl()}/api/q/${shareToken}/pdf`;
}

export function companyWhatsAppUrl(prefill = "") {
  const digits = String(SITE.phone || "").replace(/\D/g, "");
  const withCountry =
    digits.length === 10 ? `91${digits}` : digits.startsWith("91") ? digits : digits;
  const base =
    withCountry.length >= 10 ? `https://wa.me/${withCountry}` : "https://wa.me/919059814164";
  if (!prefill) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}
