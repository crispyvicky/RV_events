import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const GOLD = "#b08d57";
const CHARCOAL = "#1a1712";
const INK = "#0c0c0c";
const MUTED = "#6e675c";
const LINE = "#d4cfc6";
const SOFT = "#f4efe6";

const styles = StyleSheet.create({
  page: {
    padding: 0,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: INK,
  },
  brandBar: {
    backgroundColor: INK,
    paddingVertical: 22,
    paddingHorizontal: 36,
  },
  brandName: {
    fontSize: 18,
    letterSpacing: 4,
    color: "#f3f0eb",
    textTransform: "uppercase",
  },
  brandTag: {
    marginTop: 6,
    fontSize: 9,
    letterSpacing: 2,
    color: GOLD,
    textTransform: "uppercase",
  },
  brandMeta: {
    marginTop: 10,
    fontSize: 9,
    color: "#c8c2b8",
    lineHeight: 1.5,
  },
  body: {
    paddingHorizontal: 36,
    paddingTop: 28,
    paddingBottom: 36,
  },
  cardsRow: {
    flexDirection: "row",
    marginBottom: 22,
  },
  card: {
    flex: 1,
    borderWidth: 1,
    borderColor: LINE,
    padding: 14,
    backgroundColor: SOFT,
  },
  cardSpacer: {
    width: 14,
  },
  cardLabel: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: GOLD,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 12,
    color: CHARCOAL,
    marginBottom: 4,
  },
  cardLine: {
    fontSize: 9,
    color: MUTED,
    marginBottom: 2,
    lineHeight: 1.4,
  },
  sectionLabel: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: GOLD,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  table: {
    borderWidth: 1,
    borderColor: LINE,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: CHARCOAL,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  th: {
    color: "#f3f0eb",
    fontSize: 8,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  tableRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: LINE,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  colDesc: { width: "46%" },
  colQty: { width: "14%" },
  colRate: { width: "20%" },
  colAmt: { width: "20%", textAlign: "right" },
  cell: { fontSize: 9, color: CHARCOAL },
  cellMuted: { fontSize: 9, color: MUTED },
  totalsWrap: {
    marginTop: 18,
    alignItems: "flex-end",
  },
  totalsBox: {
    width: 220,
    borderWidth: 1,
    borderColor: LINE,
    padding: 12,
  },
  totalLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  totalLabel: { fontSize: 9, color: MUTED },
  totalValue: { fontSize: 9, color: CHARCOAL },
  grandRule: {
    borderTopWidth: 1.5,
    borderTopColor: GOLD,
    marginTop: 6,
    marginBottom: 8,
  },
  grandLabel: { fontSize: 11, color: CHARCOAL },
  grandValue: { fontSize: 12, color: GOLD },
  notesBox: {
    marginTop: 24,
    borderWidth: 1,
    borderColor: LINE,
    borderLeftWidth: 3,
    borderLeftColor: GOLD,
    padding: 14,
    backgroundColor: SOFT,
  },
  notesLabel: {
    fontSize: 9,
    letterSpacing: 1.2,
    color: GOLD,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  notesText: {
    fontSize: 9,
    color: MUTED,
    lineHeight: 1.5,
  },
  footer: {
    marginTop: 28,
    fontSize: 8,
    color: MUTED,
    textAlign: "center",
    letterSpacing: 0.5,
  },
});

function money(n) {
  return `INR ${Number(n || 0).toLocaleString("en-IN")}`;
}

export function QuotePdfDocument({ quote, settings }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.brandBar}>
          <Text style={styles.brandName}>{settings.companyName || "RV EVENTS"}</Text>
          <Text style={styles.brandTag}>Experiences shaped with intention</Text>
          <Text style={styles.brandMeta}>
            {settings.address || "Hyderabad & Kakinada"}
            {"\n"}
            {settings.email || "maha@rvevents.co"} · {settings.phone || ""}
          </Text>
        </View>

        <View style={styles.body}>
          <View style={styles.cardsRow}>
            <View style={styles.card}>
              <Text style={styles.cardLabel}>Bill to</Text>
              <Text style={styles.cardTitle}>{quote.client?.name || "—"}</Text>
              {quote.client?.email ? (
                <Text style={styles.cardLine}>{quote.client.email}</Text>
              ) : null}
              {quote.client?.phone ? (
                <Text style={styles.cardLine}>{quote.client.phone}</Text>
              ) : null}
              {quote.client?.city ? (
                <Text style={styles.cardLine}>{quote.client.city}</Text>
              ) : null}
            </View>
            <View style={styles.cardSpacer} />
            <View style={styles.card}>
              <Text style={styles.cardLabel}>Quotation</Text>
              <Text style={styles.cardTitle}>{quote.quoteNumber || "—"}</Text>
              <Text style={styles.cardLine}>Status: {quote.status || "draft"}</Text>
              <Text style={styles.cardLine}>
                Event: {quote.event?.type || "Custom"}
                {quote.event?.date ? ` · ${quote.event.date}` : ""}
              </Text>
              {quote.event?.venue ? (
                <Text style={styles.cardLine}>Venue: {quote.event.venue}</Text>
              ) : null}
              {quote.validityDate ? (
                <Text style={styles.cardLine}>Valid until: {quote.validityDate}</Text>
              ) : null}
            </View>
          </View>

          <Text style={styles.sectionLabel}>Line items</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.th, styles.colDesc]}>Description</Text>
              <Text style={[styles.th, styles.colQty]}>Qty</Text>
              <Text style={[styles.th, styles.colRate]}>Rate</Text>
              <Text style={[styles.th, styles.colAmt]}>Amount</Text>
            </View>
            {(quote.lineItems || []).map((item, i) => (
              <View key={i} style={styles.tableRow}>
                <Text style={[styles.cell, styles.colDesc]}>{item.description}</Text>
                <Text style={[styles.cellMuted, styles.colQty]}>
                  {item.qty} {item.unit}
                </Text>
                <Text style={[styles.cellMuted, styles.colRate]}>{money(item.rate)}</Text>
                <Text style={[styles.cell, styles.colAmt]}>{money(item.amount)}</Text>
              </View>
            ))}
          </View>

          <View style={styles.totalsWrap}>
            <View style={styles.totalsBox}>
              <View style={styles.totalLine}>
                <Text style={styles.totalLabel}>Subtotal</Text>
                <Text style={styles.totalValue}>{money(quote.subtotal)}</Text>
              </View>
              {Number(quote.discount) > 0 ? (
                <View style={styles.totalLine}>
                  <Text style={styles.totalLabel}>Discount</Text>
                  <Text style={styles.totalValue}>- {money(quote.discount)}</Text>
                </View>
              ) : null}
              <View style={styles.totalLine}>
                <Text style={styles.totalLabel}>
                  GST ({quote.gstPercent || settings.gstPercent || 18}%)
                </Text>
                <Text style={styles.totalValue}>{money(quote.gst)}</Text>
              </View>
              <View style={styles.totalLine}>
                <Text style={styles.totalLabel}>CGST</Text>
                <Text style={styles.totalValue}>{money(quote.cgst)}</Text>
              </View>
              <View style={styles.totalLine}>
                <Text style={styles.totalLabel}>SGST</Text>
                <Text style={styles.totalValue}>{money(quote.sgst)}</Text>
              </View>
              <View style={styles.grandRule} />
              <View style={styles.totalLine}>
                <Text style={styles.grandLabel}>Grand Total</Text>
                <Text style={styles.grandValue}>{money(quote.grandTotal)}</Text>
              </View>
            </View>
          </View>

          {quote.notes ? (
            <View style={styles.notesBox}>
              <Text style={styles.notesLabel}>Notes</Text>
              <Text style={styles.notesText}>{quote.notes}</Text>
            </View>
          ) : null}

          <Text style={styles.footer}>
            {settings.companyName || "RV EVENTS"} · Hyderabad & Kakinada
          </Text>
        </View>
      </Page>
    </Document>
  );
}
