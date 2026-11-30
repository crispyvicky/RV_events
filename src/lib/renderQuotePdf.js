import { createElement } from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { registerStdFonts } from "pdfkit";
import Helvetica from "pdfkit/standard-fonts/Helvetica";
import HelveticaBold from "pdfkit/standard-fonts/HelveticaBold";
import HelveticaOblique from "pdfkit/standard-fonts/HelveticaOblique";
import HelveticaBoldOblique from "pdfkit/standard-fonts/HelveticaBoldOblique";
import { QuotePdfDocument } from "@/components/admin/QuotePdfDocument";

let fontsReady = false;

function ensurePdfFonts() {
  if (fontsReady) return;
  registerStdFonts(Helvetica, HelveticaBold, HelveticaOblique, HelveticaBoldOblique);
  fontsReady = true;
}

/** Render quotation PDF as a Uint8Array safe for Response bodies */
export async function renderQuotePdfBuffer(quote, settings) {
  ensurePdfFonts();
  const buffer = await renderToBuffer(
    createElement(QuotePdfDocument, { quote, settings })
  );
  return buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
}
