import { getDb, hasMongoConfig } from "@/lib/mongodb";
import { clientQuotePdfUrl, companyWhatsAppUrl, resolveCompanyEmail } from "@/lib/quoteShare";
import { SITE } from "@/lib/constants";

export async function GET(_request, { params }) {
  if (!hasMongoConfig()) {
    return Response.json({ error: "Not available" }, { status: 503 });
  }

  const { token } = await params;
  if (!token || token.length < 16) {
    return Response.json({ error: "Invalid link" }, { status: 400 });
  }

  const db = await getDb();
  const quote = await db.collection("quotations").findOne({ shareToken: token });
  if (!quote) return Response.json({ error: "Quotation not found" }, { status: 404 });

  const settings =
    (await db.collection("settings").findOne({ key: "company" })) || {};

  const chatPrefill = `Hi RV EVENTS, I have a question about quotation ${quote.quoteNumber}.`;

  return Response.json({
    quotation: {
      quoteNumber: quote.quoteNumber,
      status: quote.status,
      client: {
        name: quote.client?.name || "",
        city: quote.client?.city || "",
      },
      event: quote.event || {},
      lineItems: quote.lineItems || [],
      subtotal: quote.subtotal,
      discount: quote.discount || 0,
      gstPercent: quote.gstPercent,
      gst: quote.gst,
      cgst: quote.cgst,
      sgst: quote.sgst,
      grandTotal: quote.grandTotal,
      notes: quote.notes || "",
      validityDate: quote.validityDate || null,
      pdfUrl: clientQuotePdfUrl(token),
      chatUrl: companyWhatsAppUrl(chatPrefill),
    },
    company: {
      name: settings.companyName || SITE.name,
      email: resolveCompanyEmail(settings.email),
      phone: settings.phone || SITE.phone,
      address: settings.address || "Hyderabad & Kakinada",
    },
  });
}
