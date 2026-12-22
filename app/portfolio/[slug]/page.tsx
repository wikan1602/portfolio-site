import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCaseStudy, getPublishedProjects } from "@/lib/projects";

// Re-read the database at most every 5 minutes; new slugs are rendered on first visit.
export const revalidate = 300;

export async function generateStaticParams() {
  const rows = await getPublishedProjects();
  return rows.filter((p) => p.problem).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return { title: "Case Study Not Found | Wikan" };
  return {
    title: `${study.title} | Wikan`,
    description: (study.problem ?? "").slice(0, 155),
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const row = await getCaseStudy(slug);
  if (!row) notFound();
  const study = {
    ...row,
    problem: row.problem ?? "",
    context: row.context ?? "",
    contributions: row.contributions ?? [],
    stack: row.stack ?? [],
    results: row.results ?? [],
  };

  return (
    <>
      {/* Header */}
      <section className="border-b border-border px-[clamp(18px,4vw,40px)] pt-[clamp(36px,5vw,64px)] pb-[clamp(28px,3vw,44px)]">
        <a href="/portfolio" className="font-mono text-[12px] text-accent hover:opacity-80 transition-opacity inline-flex items-center gap-1.5 min-h-11 mb-3">
          ← Back to work
        </a>
        <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-accent mb-3">{study.category}</div>
        <h1 className="text-[clamp(28px,4vw,52px)] font-extrabold tracking-[-0.03em] leading-[1.02] m-0 max-w-[22ch]">{study.title}</h1>
        <div className="inline-flex items-center gap-2 border border-border-strong text-live font-mono text-[11px] px-3 py-1.5 rounded-[2px] mt-5">
          {study.context}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-5">
          {study.tags.map((tag) => (
            <span key={tag} className="font-mono text-[10px] text-subtle border border-border px-[7px] py-[3px] rounded-[2px]">{tag}</span>
          ))}
        </div>
      </section>

      <div className="max-w-[74ch] mx-auto px-[clamp(18px,4vw,40px)] py-[clamp(36px,4vw,56px)] flex flex-col gap-12">
        {/* Problem */}
        <section className="flex flex-col gap-3">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">Problem statement</h2>
          <p className="text-[16px] text-fg leading-[1.7] m-0">{study.problem}</p>
        </section>

        {/* Contribution */}
        <section className="flex flex-col gap-4">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">My contribution</h2>
          <div className="flex flex-col gap-px bg-border border border-border">
            {study.contributions.map((c) => (
              <div key={c.label} className="bg-bg p-5">
                <h3 className="text-sm font-bold text-accent mb-1.5">{c.label}</h3>
                <p className="text-sm text-muted leading-[1.6] m-0">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section className="flex flex-col gap-3">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">Technical stack</h2>
          <div className="flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <span key={tech} className="font-mono text-[11px] text-muted border border-border-strong px-[9px] py-[5px] rounded-[2px]">{tech}</span>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="flex flex-col gap-3">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">Results &amp; impact</h2>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            {study.results.map((r, i) => (
              <li key={i} className="text-[14.5px] text-fg leading-[1.6] flex gap-3">
                <span className="text-live font-bold shrink-0">✓</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        {study.externalUrl && (
          <a href={study.externalUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-[13px] text-accent hover:opacity-80 transition-opacity">
            View on GitHub ↗
          </a>
        )}
      </div>

      {/* CTA */}
      <section className="border-t border-border px-[clamp(18px,4vw,40px)] py-[clamp(40px,5vw,64px)] text-center">
        <p className="text-muted text-[15px] mb-5">Have a similar challenge you want to solve?</p>
        <a href="/contact" className="inline-flex items-center gap-2.5 bg-fg text-bg text-[15px] font-semibold px-[26px] py-3.5 rounded-[2px] hover:opacity-90 transition-opacity">
          Start a project discussion <span className="font-mono">→</span>
        </a>
      </section>
    </>
  );
}
