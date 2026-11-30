import { getDb, hasMongoConfig } from "@/lib/mongodb";
import { SITE } from "@/lib/constants";
import { resolveCompanyEmail } from "@/lib/quoteShare";
import { renderQuotePdfBuffer } from "@/lib/renderQuotePdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request, { params }) {
  try {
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

    const raw = (await db.collection("settings").findOne({ key: "company" })) || {};

    const settings = {
      companyName: raw.companyName || SITE.name,
      email: resolveCompanyEmail(raw.email),
      phone: raw.phone || SITE.phone,
      address: raw.address || "Hyderabad & Kakinada",
      gstPercent: raw.gstPercent ?? 18,
    };

    const bytes = await renderQuotePdfBuffer(quote, settings);

    return new Response(bytes, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${quote.quoteNumber || "quote"}.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("Public quote PDF failed:", err);
    return Response.json(
      { error: err?.message || "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
