import Link from "next/link";
import { presentation } from "@/lib/cases";

type Case = { slug: string; title: string; description: string };

// A case study beside its figure. `stacked` puts the figure on top, for narrow columns.
export default function CaseRow({ project, stacked = false }: { project: Case; stacked?: boolean }) {
  const p = presentation[project.slug];
  return (
    <article className={`group relative grid gap-x-[clamp(28px,4vw,64px)] gap-y-6 ${stacked ? "row-span-2 grid-rows-subgrid" : "lg:grid-cols-12"}`}>
      {p && <div className={stacked ? "" : "lg:col-span-7"}>{p.figure}</div>}
      <div className={stacked ? "" : "self-center lg:col-span-5"}>
        <h3 className={`font-bold leading-[1.12] tracking-[-0.025em] ${stacked ? "text-[clamp(22px,2vw,28px)]" : "text-[clamp(26px,3vw,42px)]"}`}>
          {/* The link's ::after covers the whole row, so the figure is clickable too. */}
          <Link href={`/portfolio/${project.slug}`} className="decoration-accent decoration-2 underline-offset-[0.18em] after:absolute after:inset-0 group-hover:underline">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-muted">{p?.summary ?? project.description}</p>
        {p?.proof && <p className="mt-4 font-semibold">{p.proof}</p>}
      </div>
    </article>
  );
}
