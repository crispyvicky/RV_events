import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { themeForEventType } from "@/lib/quoteThemes";
import { DoubleFrame, LeafDivider, ThemeCorners } from "@/components/admin/QuotePdfOrnaments";

function money(n) {
  return `INR ${Number(n || 0).toLocaleString("en-IN")}`;
}

function buildStyles(theme) {
  const serif = theme.ornament === "floral" || theme.ornament === "botanical" || theme.ornament === "editorial";
  const displayFont = serif ? "Times-Roman" : "Helvetica";
  const bodyFont = serif ? "Times-Roman" : "Helvetica";
  const boldFont = serif ? "Times-Bold" : "Helvetica-Bold";

  return StyleSheet.create({
    page: {
      padding: 0,
      fontSize: 10,
      fontFamily: bodyFont,
      color: theme.ink,
      backgroundColor: theme.pageBg,
    },
    headerDark: {
      backgroundColor: theme.headerBg,
      paddingTop: 28,
      paddingBottom: 20,
      paddingHorizontal: 40,
      alignItems: "center",
    },
    headerLight: {
      paddingTop: 36,
      paddingBottom: 16,
      paddingHorizontal: 40,
      alignItems: "center",
    },
    brandName: {
      fontFamily: boldFont,
      fontSize: theme.headerMode === "light" ? 26 : 20,
      letterSpacing: 5,
      color: theme.headerMode === "light" ? theme.brand : theme.brandSoft,
      textAlign: "center",
    },
    brandTag: {
      marginTop: 8,
      fontFamily: displayFont,
      fontSize: 9,
      letterSpacing: 2.2,
      color: theme.headerMode === "light" ? theme.accentDeep : theme.brand,
      textAlign: "center",
    },
    brandMeta: {
      marginTop: 10,
      fontSize: 8.5,
      color: theme.headerMode === "light" ? theme.muted : "#C8C2B8",
      textAlign: "center",
      letterSpacing: 0.3,
    },
    contactBar: {
      backgroundColor: theme.navy,
      paddingVertical: 8,
      paddingHorizontal: 40,
      alignItems: "center",
    },
    contactBarText: {
      fontSize: 8,
      color: theme.brandSoft,
      letterSpacing: 0.4,
    },
    body: {
      paddingHorizontal: 40,
      paddingTop: theme.headerMode === "light" ? 18 : 24,
      paddingBottom: 40,
    },
    cardsRow: {
      flexDirection: "row",
      marginBottom: 20,
    },
    cardSpacer: { width: 14 },
    cardLabel: {
      fontFamily: boldFont,
      fontSize: 8,
      letterSpacing: 1.6,
      color: theme.accentDeep,
      marginBottom: 8,
    },
    cardTitle: {
      fontFamily: boldFont,
      fontSize: 12,
      color: theme.ink,
      marginBottom: 4,
    },
    cardLine: {
      fontSize: 9,
      color: theme.muted,
      marginBottom: 2,
      lineHeight: 1.4,
    },
    sectionLabel: {
      fontFamily: boldFont,
      fontSize: 9,
      letterSpacing: 1.6,
      color: theme.accentDeep,
      marginBottom: 10,
    },
    table: {
      borderWidth: 1,
      borderColor: theme.line,
    },
    tableHeader: {
      flexDirection: "row",
      backgroundColor: theme.tableHeaderBg,
      paddingVertical: 9,
      paddingHorizontal: 10,
    },
    th: {
      fontFamily: boldFont,
      color: theme.tableHeaderText,
      fontSize: 8,
      letterSpacing: 1,
    },
    tableRow: {
      flexDirection: "row",
      borderTopWidth: 1,
      borderTopColor: theme.line,
      paddingVertical: 9,
      paddingHorizontal: 10,
      backgroundColor: "#FFFFFF",
    },
    colDesc: { width: "46%" },
    colQty: { width: "14%" },
    colRate: { width: "20%" },
    colAmt: { width: "20%", textAlign: "right" },
    cell: { fontSize: 9, color: theme.ink },
    cellMuted: { fontSize: 9, color: theme.muted },
    dividerWrap: {
      marginTop: 14,
      marginBottom: 6,
      alignItems: "flex-end",
    },
    totalsWrap: {
      marginTop: 8,
      alignItems: "flex-end",
    },
    totalsBox: {
      width: 230,
      paddingVertical: 4,
    },
    totalLine: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 5,
    },
    totalLabel: { fontSize: 9, color: theme.muted },
    totalValue: { fontSize: 9, color: theme.ink },
    grandLabel: { fontFamily: boldFont, fontSize: 11, color: theme.ink },
    grandValue: { fontFamily: boldFont, fontSize: 13, color: theme.accentDeep },
    notesLabel: {
      fontFamily: boldFont,
      fontSize: 8,
      letterSpacing: 1.4,
      color: theme.accentDeep,
      marginBottom: 6,
    },
    notesText: {
      fontSize: 9,
      color: theme.muted,
      lineHeight: 1.5,
    },
    footer: {
      marginTop: 22,
      fontSize: 8,
      color: theme.footer,
      textAlign: "center",
      letterSpacing: 0.6,
    },
  });
}

export function QuotePdfDocument({ quote, settings }) {
  const eventType = quote.event?.type || "Custom";
  const theme = themeForEventType(eventType);
  const styles = buildStyles(theme);
  const company = settings.companyName || "RV EVENTS";
  const email = settings.email || "maha@rvevents.co";
  const phone = settings.phone || "+91 90598 14164";
  const address = settings.address || "Hyderabad & Kakinada";
  const contactLine = `${address}  |  ${email}  |  ${phone}`;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <ThemeCorners theme={theme} />

        {theme.headerMode === "light" ? (
          <View style={styles.headerLight}>
            <Text style={styles.brandName}>{company.toUpperCase()}</Text>
            <Text style={styles.brandTag}>EXPERIENCES SHAPED WITH INTENTION</Text>
            <Text style={styles.brandMeta}>{contactLine}</Text>
          </View>
        ) : (
          <>
            <View style={styles.headerDark}>
              <Text style={styles.brandName}>{company.toUpperCase()}</Text>
              <Text style={styles.brandTag}>EXPERIENCES SHAPED WITH INTENTION</Text>
            </View>
            <View style={styles.contactBar}>
              <Text style={styles.contactBarText}>{contactLine}</Text>
            </View>
          </>
        )}

        <View style={styles.body}>
          <View style={styles.cardsRow}>
            <DoubleFrame theme={theme} style={{ flex: 1 }}>
              <Text style={styles.cardLabel}>BILL TO</Text>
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
            </DoubleFrame>
            <View style={styles.cardSpacer} />
            <DoubleFrame theme={theme} style={{ flex: 1 }}>
              <Text style={styles.cardLabel}>QUOTATION</Text>
              <Text style={styles.cardTitle}>{quote.quoteNumber || "—"}</Text>
              <Text style={styles.cardLine}>Status: {quote.status || "draft"}</Text>
              <Text style={styles.cardLine}>
                Event: {eventType}
                {quote.event?.date ? ` · ${quote.event.date}` : ""}
              </Text>
              {quote.event?.venue ? (
                <Text style={styles.cardLine}>Venue: {quote.event.venue}</Text>
              ) : null}
              {quote.validityDate ? (
                <Text style={styles.cardLine}>Valid until: {quote.validityDate}</Text>
              ) : null}
            </DoubleFrame>
          </View>

          <Text style={styles.sectionLabel}>LINE ITEMS</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.th, styles.colDesc]}>DESCRIPTION</Text>
              <Text style={[styles.th, styles.colQty]}>QTY</Text>
              <Text style={[styles.th, styles.colRate]}>RATE</Text>
              <Text style={[styles.th, styles.colAmt]}>AMOUNT</Text>
            </View>
            {(quote.lineItems || []).map((item, i) => (
              <View key={i} style={styles.tableRow}>
                <Text style={[styles.cell, styles.colDesc]}>{item.description || ""}</Text>
                <Text style={[styles.cellMuted, styles.colQty]}>
                  {item.qty} {item.unit || ""}
                </Text>
                <Text style={[styles.cellMuted, styles.colRate]}>{money(item.rate)}</Text>
                <Text style={[styles.cell, styles.colAmt]}>{money(item.amount)}</Text>
              </View>
            ))}
          </View>

          <View style={styles.dividerWrap}>
            <LeafDivider theme={theme} width={230} />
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
              <View style={{ marginVertical: 6 }}>
                <LeafDivider theme={theme} width={230} />
              </View>
              <View style={styles.totalLine}>
                <Text style={styles.grandLabel}>Grand Total</Text>
                <Text style={styles.grandValue}>{money(quote.grandTotal)}</Text>
              </View>
            </View>
          </View>

          {quote.notes ? (
            <DoubleFrame theme={theme} style={{ marginTop: 22, backgroundColor: theme.notesBg }}>
              <Text style={styles.notesLabel}>NOTES</Text>
              <Text style={styles.notesText}>{quote.notes}</Text>
            </DoubleFrame>
          ) : null}

          <Text style={styles.footer}>
            {company} · Hyderabad & Kakinada
          </Text>
        </View>
      </Page>
    </Document>
  );
}
