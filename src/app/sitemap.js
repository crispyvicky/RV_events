import { getBlogs } from "@/lib/blogs";
import { SITE } from "@/lib/constants";
import { getProjects, getServices } from "@/lib/data";

function origin() {
  return (SITE.url || "https://www.rvevents.co").replace(/\/$/, "");
}

export default async function sitemap() {
  const base = origin();
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.9, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/get-quote", priority: 0.85, changeFrequency: "monthly" },
  ].map((route) => ({
    url: `${base}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  let services = [];
  let projects = [];
  let blogs = [];
  try {
    [services, projects, blogs] = await Promise.all([
      getServices(),
      getProjects(),
      getBlogs({ publishedOnly: true }),
    ]);
  } catch {
    services = [];
    projects = [];
    blogs = [];
  }

  const serviceRoutes = (services || []).map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: s.updatedAt ? new Date(s.updatedAt) : now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const projectRoutes = (projects || []).map((p) => ({
    url: `${base}/portfolio/${p.slug}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const blogRoutes = (blogs || []).map((b) => ({
    url: `${base}/blog/${b.slug}`,
    lastModified: b.updatedAt
      ? new Date(b.updatedAt)
      : b.publishedAt
        ? new Date(b.publishedAt)
        : now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes];
}
