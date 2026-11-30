import { SITE } from "@/lib/constants";
import { getProjects, getServices } from "@/lib/data";

function origin() {
  return (SITE.url || "http://localhost:3000").replace(/\/$/, "");
}

export default async function sitemap() {
  const base = origin();
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" },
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
  try {
    [services, projects] = await Promise.all([getServices(), getProjects()]);
  } catch {
    services = [];
    projects = [];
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

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}
