import { SITE } from "./constants";
import { whatsappHref } from "./siteContact";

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
  return whatsappHref(prefill, SITE.whatsapp || SITE.phone);
}
