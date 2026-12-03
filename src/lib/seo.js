import { SITE } from "./constants";

function siteOrigin() {
  return (SITE.url || "http://localhost:3000").replace(/\/$/, "");
}

export function pageMeta({ title, description, path = "/", image, noIndex = false }) {
  const origin = siteOrigin();
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`;
  const url = `${origin}${path === "/" ? "" : path}`;
  const desc = description || SITE.description;
  const ogImage = image || `${origin}/brand/rv-logo-full.jpg`;

  return {
    title: fullTitle,
    description: desc,
    keywords: [
      "RV EVENTS",
      "event management Hyderabad",
      "event management Kakinada",
      "wedding planner Hyderabad",
      "corporate events Hyderabad",
      "destination wedding Andhra Pradesh",
      "event planner Telangana",
    ],
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
    other: {
      "geo.region": "IN-TG",
      "geo.placename": "Hyderabad, Kakinada",
      "ICBM": "17.3850, 78.4867",
    },
  };
}

export function organizationJsonLd() {
  const origin = siteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: origin,
    email: SITE.email,
    telephone: SITE.phone,
    description: SITE.description,
    logo: `${origin}/brand/rv-logo.png?v=3`,
    sameAs: [],
    areaServed: SITE.cities.map((city) => ({
      "@type": "City",
      name: city,
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.phone,
        contactType: "customer service",
        email: SITE.email,
        areaServed: "IN",
        availableLanguage: ["English", "Telugu", "Hindi"],
      },
    ],
  };
}

export function localBusinessJsonLd() {
  const origin = siteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EventVenue"],
    "@id": `${origin}/#business`,
    name: SITE.name,
    description: SITE.description,
    url: origin,
    email: SITE.email,
    telephone: SITE.phone,
    image: `${origin}/brand/rv-logo-full.jpg`,
    priceRange: "₹₹₹",
    currenciesAccepted: "INR",
    openingHours: "Mo-Sa 10:00-19:00",
    areaServed: SITE.cities.map((city) => ({
      "@type": "City",
      name: city,
    })),
    address: [
      {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "Kakinada",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.385,
      longitude: 78.4867,
    },
  };
}

export function websiteJsonLd() {
  const origin = siteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: origin,
    description: SITE.description,
    publisher: { "@type": "Organization", name: SITE.name },
    potentialAction: {
      "@type": "SearchAction",
      target: `${origin}/get-quote`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function breadcrumbJsonLd(items) {
  const origin = siteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${origin}${item.path}`,
    })),
  };
}
