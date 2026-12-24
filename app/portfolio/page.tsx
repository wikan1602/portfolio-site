import { Suspense } from "react";
import CaseRow from "@/components/CaseRow";
import PageHeader from "@/components/PageHeader";
import ProjectIndex, { ProjectList } from "@/components/ProjectIndex";
import { byStrength } from "@/lib/cases";
import { monthYear } from "@/lib/format";
import { getPublishedProjects } from "@/lib/projects";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Work",
  "Case studies and open-source projects by Wikan Priambudi: on-premise AI, clinical machine learning, data pipelines and software.",
  "/portfolio",
);

// Re-read the database at most every 5 minutes; edits made in Drizzle Studio show up after that.
export const revalidate = 300;

export default async function PortfolioPage() {
  const rows = await getPublishedProjects();
  const cases = rows.filter((p) => p.problem).sort(byStrength);
  const projects = rows
    .filter((p) => !p.problem)
    .map((p) => ({
      slug: p.slug,
      group: p.group,
      title: p.title,
      description: p.description,
      impact: p.impact,
      tags: p.tags,
      date: p.projectDate && monthYear(p.projectDate),
      url: p.externalUrl,
    }));

  return (
    <>
      <PageHeader title="Work">
        <p>
          {cases.length} case studies from hospital and clinical projects, then {projects.length} more you can read the code of.
        </p>
      </PageHeader>

      <section aria-label="Case studies" className="shell flex flex-col gap-[clamp(56px,7vw,112px)] pb-[clamp(72px,9vw,136px)]">
        {cases.map((p) => <CaseRow key={p.slug} project={p} />)}
      </section>

      <section className="bg-surface py-[clamp(56px,7vw,104px)]">
        <div className="shell">
          <h2 className="mb-8 text-[clamp(28px,3.4vw,48px)] font-bold tracking-[-0.035em]">On GitHub</h2>
          {/* The filter lives in the URL, so the static HTML carries the full list as fallback. */}
          <Suspense fallback={<ProjectList projects={projects} />}>
            <ProjectIndex projects={projects} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
