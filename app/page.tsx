import type { Metadata } from "next";
import Link from "next/link";
import CaseRow from "@/components/CaseRow";
import SignalScrubber from "@/components/SignalScrubber";
import Trace from "@/components/Trace";
import { articles } from "@/lib/articles";
import { byStrength } from "@/lib/cases";
import { monthYear } from "@/lib/format";
import { getPublishedProjects } from "@/lib/projects";
import { pulse, SECONDS } from "@/lib/signal";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Re-read the database at most every 5 minutes.
export const revalidate = 300;

export default async function Home() {
  const projects = await getPublishedProjects();
  const cases = projects.filter((p) => p.problem).sort(byStrength);
  const [lead, ...others] = cases.slice(0, 3);
  const recent = projects.filter((p) => !p.problem && p.externalUrl && p.projectDate).slice(0, 4);
  const article = articles[0];

  return (
    <>
      <section className="on-field overflow-hidden bg-field text-on-field">
        <div className="shell pb-[clamp(28px,4vh,48px)] pt-[clamp(44px,8vh,92px)]">
          <h1 className="max-w-[17ch] text-[clamp(40px,6.6vw,96px)] font-bold leading-[0.98] tracking-[-0.045em]">
            AI and automation for data that can’t leave the building.
          </h1>
          <div className="mt-[clamp(24px,3.5vh,40px)] flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
            <p className="max-w-[54ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-on-field-muted">
              I&apos;m Wikan, a biomedical engineer in Bandung. I build backends, workflow automation and language models that run on your own servers.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link href="/contact" className="flex min-h-12 items-center bg-signal px-6 font-semibold text-ink transition-colors hover:bg-on-field">
                Start a project
              </Link>
              <Link href="/portfolio" className="link flex min-h-12 items-center font-semibold">
                See the work
              </Link>
            </div>
          </div>
        </div>

        <SignalScrubber raw={<Trace signal={pulse.raw} strokeWidth={1.5} className="min-w-[860px]" />} clean={<Trace signal={pulse.clean} strokeWidth={3} className="min-w-[860px]" />} />

        <div className="border-t border-field-line">
          <div className="shell flex flex-wrap justify-between gap-x-12 gap-y-2 py-5 text-[15px] leading-relaxed text-on-field-muted">
            <p>
              Drag the filter. In {SECONDS} seconds of raw signal, a simple detector counts{" "}
              <strong className="font-semibold text-on-field">{pulse.raw.peaks.length} heartbeats</strong>. After filtering it finds{" "}
              <strong className="font-semibold text-signal">{pulse.clean.peaks.length}</strong>, the true number.
            </p>
            <p>Synthetic pulse signal, not patient data.</p>
          </div>
        </div>
      </section>

      <section className="shell py-[clamp(64px,9vw,136px)]">
        <h2 className="mb-[clamp(28px,4vw,52px)] text-[clamp(28px,3.4vw,48px)] font-bold tracking-[-0.035em]">Selected work</h2>
        {lead && <CaseRow project={lead} />}
        <div className="mt-[clamp(48px,6vw,88px)] grid gap-x-[clamp(28px,4vw,64px)] gap-y-6 max-md:gap-y-10 md:grid-cols-2">
          {others.map((p) => <CaseRow key={p.slug} project={p} stacked />)}
        </div>
        <Link href="/portfolio" className="link mt-12 inline-flex min-h-11 items-center text-lg font-semibold">
          All {projects.length} projects
        </Link>
      </section>

      <section className="bg-surface py-[clamp(56px,7vw,104px)]">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.05] tracking-[-0.035em] lg:col-span-5">
            From biomedical engineering to AI.
          </h2>
          <div className="text-[clamp(17px,1.4vw,20px)] leading-relaxed lg:col-span-7">
            <p>
              I studied biomedical engineering at Institut Teknologi Bandung, then moved into backend and AI engineering. I can talk a problem through with a clinician and then build the pipeline that solves it.
            </p>
            <p className="mt-5 text-muted">
              That background led to a first place at the West Java Health Tech Innovation Competition 2025 and a paper presented at ISPACS 2025.
            </p>
            <p className="mt-7 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
              <Link href="/services" className="link inline-flex min-h-11 items-center">What I can build for you</Link>
              <Link href="/about" className="link inline-flex min-h-11 items-center">More about me</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-14 py-[clamp(64px,8vw,120px)] lg:grid-cols-12">
        {recent.length > 0 && (
          <div className="lg:col-span-7">
            <h2 className="mb-5 text-2xl font-bold tracking-[-0.025em]">Recently on GitHub</h2>
            <ul>
              {recent.map((p) => (
                <li key={p.slug} className="border-t border-line">
                  <a href={p.externalUrl!} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between gap-6 py-4">
                    <span className="text-[17px] font-medium leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">{p.title}</span>
                    <span className="shrink-0 text-[15px] tabular-nums text-muted">{monthYear(p.projectDate!)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="lg:col-span-5">
          <h2 className="mb-5 text-2xl font-bold tracking-[-0.025em]">Latest writing</h2>
          <article className="border-t border-line pt-4">
            <h3 className="text-[17px] font-medium leading-snug">
              <Link href={`/blog/${article.slug}`} className="decoration-accent decoration-2 underline-offset-4 hover:underline">{article.title}</Link>
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{article.excerpt}</p>
          </article>
        </div>
      </section>
    </>
  );
}
