import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { getPublishedProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getPublishedProjects();
  return [
    ...["", "/portfolio", "/services", "/about", "/blog", "/contact"].map((path) => ({ url: site.url + path })),
    ...projects.filter((p) => p.problem).map((p) => ({ url: `${site.url}/portfolio/${p.slug}`, lastModified: p.updatedAt })),
    ...articles.map((a) => ({ url: `${site.url}/blog/${a.slug}`, lastModified: a.date })),
  ];
}
