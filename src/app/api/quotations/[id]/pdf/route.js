import { ObjectId } from "mongodb";
import { requireAdmin } from "@/lib/auth-helpers";
import { getDb } from "@/lib/mongodb";
import { SITE } from "@/lib/constants";
import { resolveCompanyEmail } from "@/lib/quoteShare";
import { renderQuotePdfBuffer } from "@/lib/renderQuotePdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request, { params }) {
  try {
    const { error } = await requireAdmin();
    if (error) return error;

    const { id } = await params;
    const db = await getDb();
    const quote = await db.collection("quotations").findOne({ _id: new ObjectId(id) });
    if (!quote) return Response.json({ error: "Not found" }, { status: 404 });

    const raw = (await db.collection("settings").findOne({ key: "company" })) || {};

    const settings = {
      companyName: raw.companyName || SITE.name,
      email: resolveCompanyEmail(raw.email),
      phone: raw.phone || SITE.phone,
      address: raw.address || "Hyderabad & Kakinada",
      gstPercent: raw.gstPercent ?? 18,
    };

    const bytes = await renderQuotePdfBuffer({ ...quote, id }, settings);

    return new Response(bytes, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${quote.quoteNumber || "quote"}.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("Admin quote PDF failed:", err);
    return Response.json(
      { error: err?.message || "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
