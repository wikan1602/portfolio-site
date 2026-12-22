import PortfolioGrid from "@/components/PortfolioGrid";
import { getPublishedProjects } from "@/lib/projects";

// Re-read the database at most every 5 minutes; edits made in Drizzle Studio show up after that.
export const revalidate = 300;

export default async function PortfolioPage() {
  const rows = await getPublishedProjects();
  const projects = rows.map((p, i) => ({
    slug: p.slug,
    position: i + 1,
    group: p.group,
    title: p.title,
    description: p.description,
    category: p.category,
    tags: p.tags,
    impact: p.impact,
    externalUrl: p.externalUrl,
    hasCaseStudy: !!p.problem,
  }));
  return <PortfolioGrid projects={projects} />;
}
