import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import GoogleAnalytics from "@/components/site/GoogleAnalytics";
import Providers from "@/components/Providers";
import CustomCursor from "@/components/effects/CustomCursor";
import { SITE } from "@/lib/constants";
import {
  organizationJsonLd,
  localBusinessJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
});

const body = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});

export const metadata = {
  metadataBase: new URL(SITE.url.replace(/\/$/, "")),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Event management",
  keywords: [
    "RV EVENTS",
    "event management Hyderabad",
    "event management Kakinada",
    "wedding planner Hyderabad",
    "corporate event planner",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brand/rv-logo-full.jpg",
        width: 1200,
        height: 630,
        alt: SITE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: ["/brand/rv-logo-full.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon.png?v=6", type: "image/png", sizes: "32x32" },
      { url: "/brand/rv-favicon.png?v=6", type: "image/png", sizes: "64x64" },
    ],
    shortcut: "/brand/rv-favicon.png?v=6",
    apple: [
      { url: "/apple-icon.png?v=6", type: "image/png", sizes: "180x180" },
      { url: "/brand/apple-touch-icon.png?v=6", type: "image/png", sizes: "180x180" },
    ],
  },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad, Kakinada",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = [organizationJsonLd(), localBusinessJsonLd(), websiteJsonLd()];

  return (
    <html lang="en-IN">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFab />
          <GoogleAnalytics />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
