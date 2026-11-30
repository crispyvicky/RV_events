import { createElement } from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { getDb, hasMongoConfig } from "@/lib/mongodb";
import { QuotePdfDocument } from "@/components/admin/QuotePdfDocument";
import { SITE } from "@/lib/constants";
import { resolveCompanyEmail } from "@/lib/quoteShare";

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

  const raw =
    (await db.collection("settings").findOne({ key: "company" })) || {};

  const settings = {
    companyName: raw.companyName || SITE.name,
    email: resolveCompanyEmail(raw.email),
    phone: raw.phone || SITE.phone,
    address: raw.address || "Hyderabad & Kakinada",
    gstPercent: raw.gstPercent ?? 18,
  };

  const buffer = await renderToBuffer(
    createElement(QuotePdfDocument, {
      quote,
      settings,
    })
  );

  return new Response(buffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${quote.quoteNumber || "quote"}.pdf"`,
    },
  });
}
