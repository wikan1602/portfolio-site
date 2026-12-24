import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { byStrength, presentation } from "@/lib/cases";
import { stripEmoji } from "@/lib/format";
import { getCaseStudy, getPublishedProjects } from "@/lib/projects";
import { pageMeta } from "@/lib/site";

// Re-read the database at most every 5 minutes; new slugs are rendered on first visit.
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const rows = await getPublishedProjects();
  return rows.filter((p) => p.problem).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return pageMeta(study.title, presentation[slug]?.summary ?? study.description, `/portfolio/${slug}`);
}

const heading = "mb-5 text-[clamp(24px,2.4vw,32px)] font-bold tracking-[-0.03em]";

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const [study, all] = await Promise.all([getCaseStudy(slug), getPublishedProjects()]);
  if (!study) notFound();

  const shown = presentation[slug];
  const cases = all.filter((p) => p.problem).sort(byStrength);
  const next = cases[(cases.findIndex((p) => p.slug === slug) + 1) % cases.length];

  return (
    <article>
      <header className="shell pt-[clamp(28px,4vw,56px)]">
        <Link href="/portfolio" className="link inline-flex min-h-11 items-center font-medium text-muted">
          All work
        </Link>
        <h1 className="mt-5 max-w-[20ch] text-[clamp(34px,5vw,68px)] font-bold leading-[1.02] tracking-[-0.04em]">{study.title}</h1>
        <p className="mt-6 max-w-[60ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-muted">
          {shown?.summary ?? study.description}
        </p>
      </header>

      <div className="shell grid gap-x-[clamp(32px,5vw,80px)] gap-y-12 py-[clamp(40px,5vw,72px)] lg:grid-cols-12">
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            {shown?.figure}
            <dl className="mt-7 grid gap-5 text-[15px] leading-relaxed">
              {study.context && (
                <div>
                  <dt className="font-semibold">Context</dt>
                  <dd className="m-0 text-muted">{stripEmoji(study.context)}</dd>
                </div>
              )}
              {!!study.stack?.length && (
                <div>
                  <dt className="font-semibold">Built with</dt>
                  <dd className="m-0 text-muted">{study.stack.join(", ")}</dd>
                </div>
              )}
            </dl>
            {study.externalUrl && (
              <a href={study.externalUrl} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex min-h-11 items-center font-semibold">
                Code on GitHub
              </a>
            )}
          </div>
        </aside>

        <div className="flex max-w-[68ch] flex-col gap-14 lg:col-span-7">
          <section>
            <h2 className={heading}>The problem</h2>
            <p className="font-serif text-[clamp(19px,1.5vw,21px)] leading-[1.65]">{study.problem}</p>
          </section>

          {!!study.contributions?.length && (
            <section>
              <h2 className={heading}>What I did</h2>
              <div className="flex flex-col gap-7">
                {study.contributions.map((c) => (
                  <div key={c.label}>
                    <h3 className="text-lg font-semibold">{c.label}</h3>
                    <p className="mt-1.5 font-serif text-[clamp(18px,1.4vw,20px)] leading-[1.65] text-muted">{c.text}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {!!study.results?.length && (
            <section>
              <h2 className={heading}>Results</h2>
              <ul className="border-b border-line">
                {study.results.map((r) => (
                  <li key={r} className="border-t border-line py-4 text-lg font-medium leading-snug">{r}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {next && next.slug !== slug && (
        <Link href={`/portfolio/${next.slug}`} className="group block bg-surface py-[clamp(36px,5vw,64px)]">
          <span className="shell block">
            <span className="block text-muted">Next case study</span>
            <span className="mt-2 block max-w-[26ch] text-[clamp(24px,3vw,42px)] font-bold leading-[1.1] tracking-[-0.03em] decoration-accent decoration-2 underline-offset-[0.18em] group-hover:underline">
              {next.title}
            </span>
          </span>
        </Link>
      )}
    </article>
  );
}
