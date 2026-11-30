import { randomBytes } from "crypto";
import { SITE } from "./constants";

const LEGACY_EMAIL = "hello@rvevents.com";

/** Prefer maha@rvevents.co; never keep missing / legacy hello@ address */
export function resolveCompanyEmail(email) {
  const value = String(email || "").trim();
  if (!value || value.toLowerCase() === LEGACY_EMAIL) return SITE.email;
  return value;
}

export function createShareToken() {
  return randomBytes(18).toString("hex");
}

export function siteBaseUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || SITE.url || "https://www.rvevents.co").replace(
    /\/$/,
    ""
  );
}

/** Public page where client can view / download / chat about the quote */
export function clientQuoteUrl(shareToken) {
  if (!shareToken) return "";
  return `${siteBaseUrl()}/q/${shareToken}`;
}

export function clientQuotePdfUrl(shareToken) {
  if (!shareToken) return "";
  return `${siteBaseUrl()}/api/q/${shareToken}/pdf`;
}

/** WhatsApp chat link to RV EVENTS team */
export function companyWhatsAppUrl(prefill = "") {
  const digits = String(SITE.phone || "").replace(/\D/g, "");
  const withCountry =
    digits.length === 10 ? `91${digits}` : digits.startsWith("91") ? digits : digits;
  const base =
    withCountry.length >= 10 ? `https://wa.me/${withCountry}` : "https://wa.me/919059814164";
  if (!prefill) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}

/**
 * Ensure quotation has a shareToken; persists if missing.
 * @returns {Promise<string>}
 */
export async function ensureQuoteShareToken(db, quote) {
  if (quote?.shareToken) return quote.shareToken;
  const shareToken = createShareToken();
  await db.collection("quotations").updateOne(
    { _id: quote._id },
    { $set: { shareToken, updatedAt: new Date() } }
  );
  quote.shareToken = shareToken;
  return shareToken;
}
