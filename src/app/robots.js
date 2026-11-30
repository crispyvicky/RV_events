import { SITE } from "@/lib/constants";

function origin() {
  return (SITE.url || "http://localhost:3000").replace(/\/$/, "");
}

export default function robots() {
  const base = origin();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api", "/api/"],
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/services", "/portfolio", "/blog", "/about", "/contact"],
        disallow: ["/admin", "/api", "/get-quote"],
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: ["/admin", "/api"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base.replace(/^https?:\/\//, ""),
  };
}
