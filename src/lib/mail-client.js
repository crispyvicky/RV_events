import { SITE } from "./constants";
import { formatINR } from "./quotes";
import {
  clientQuotePdfUrl,
  clientQuoteUrl,
  companyWhatsAppUrl,
} from "./quoteShareClient";

/** Client-safe WhatsApp message builder (no nodemailer) */
export function buildWhatsAppText(quote, settings = {}) {
  const company = settings.companyName || SITE.name;
  const lines = (quote.lineItems || [])
    .slice(0, 8)
    .map((i) => `• ${i.description} — ${formatINR(i.amount)}`)
    .join("\n");

  const type = quote.event?.type || "Custom";
  const warm =
    type === "Wedding"
      ? "With warm wishes"
      : type === "Corporate" || type === "Conference"
        ? "Dear"
        : "Hello";

  const shareUrl = quote.shareUrl || clientQuoteUrl(quote.shareToken) || "";
  const pdfUrl =
    quote.pdfUrl || (quote.shareToken ? clientQuotePdfUrl(quote.shareToken) : "") || "";
  const phone = settings.phone || SITE.phone;
  const email = settings.email || SITE.email;
  const chatUrl = companyWhatsAppUrl(
    `Hi ${company}, I have a question about quotation ${quote.quoteNumber || ""}.`
  );

  const parts = [
    `${warm} ${quote.client?.name || ""},`,
    "",
    `Thank you for choosing *${company}*.`,
    `Here is quotation *${quote.quoteNumber}* for your *${type}* in ${quote.client?.city || "your city"}.`,
    "",
    lines,
    "",
    `Subtotal: ${formatINR(quote.subtotal)}`,
    `GST: ${formatINR(quote.gst)}`,
    `*Grand total: ${formatINR(quote.grandTotal)}*`,
    "",
  ];

  if (quote.notes) {
    parts.push(`Notes: ${quote.notes}`, "");
  }

  if (shareUrl) {
    parts.push(`View quotation: ${shareUrl}`);
  }
  if (pdfUrl) {
    parts.push(`Download PDF: ${pdfUrl}`);
  }
  if (shareUrl || pdfUrl) {
    parts.push("");
  }

  parts.push(
    "We would love to refine any line item with you.",
    `Chat with us on WhatsApp: ${chatUrl}`,
    "",
    `— ${company}`,
    "Hyderabad & Kakinada",
    `${phone}`,
    `${email}`
  );

  return parts.join("\n");
}
