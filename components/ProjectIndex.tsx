"use client";

import { useSearchParams } from "next/navigation";

export type IndexProject = {
  slug: string;
  group: "ai" | "data" | "ml" | "cv" | "sw";
  title: string;
  description: string;
  impact: string;
  tags: string[];
  date: string | null;
  url: string | null;
};

const GROUPS: { key: IndexProject["group"]; label: string }[] = [
  { key: "ai", label: "AI and LLMs" },
  { key: "data", label: "Data and pipelines" },
  { key: "ml", label: "ML research" },
  { key: "cv", label: "Computer vision" },
  { key: "sw", label: "Software and apps" },
];

export default function ProjectIndex({ projects }: { projects: IndexProject[] }) {
  const param = useSearchParams().get("group");
  // Only offer groups that have projects, so no filter leads to an empty list.
  const groups = GROUPS.filter((g) => projects.some((p) => p.group === g.key));
  const active = groups.find((g) => g.key === param)?.key ?? null;
  const shown = active ? projects.filter((p) => p.group === active) : projects;

  const select = (key: string | null) =>
    window.history.replaceState(null, "", key ? `?group=${key}` : window.location.pathname);

  return (
    <>
      <div role="group" aria-label="Filter projects by field" className="mb-8 flex flex-wrap gap-2">
        {[{ key: null, label: "All" }, ...groups].map((g) => (
          <button
            key={g.label}
            type="button"
            onClick={() => select(g.key)}
            aria-pressed={active === g.key}
            className="min-h-11 border border-line px-4 text-[15px] font-medium text-muted transition-colors hover:border-fg hover:text-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
          >
            {g.label}{" "}
            <span className="tabular-nums">
              {g.key ? projects.filter((p) => p.group === g.key).length : projects.length}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      <ProjectList projects={shown} />
    </>
  );
}

export function ProjectList({ projects }: { projects: IndexProject[] }) {
  if (projects.length === 0) return <p className="text-muted">No public repositories are listed right now.</p>;
  return (
    <ul>
      {projects.map((p) => (
        <li key={p.slug} className="grid gap-x-16 gap-y-3 border-t border-line py-7 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-xl font-bold leading-snug tracking-[-0.02em]">
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="decoration-accent decoration-2 underline-offset-4 hover:underline">
                  {p.title}
                </a>
              ) : (
                p.title
              )}
            </h3>
            {p.date && <p className="mt-1.5 text-[15px] text-muted">{p.date}</p>}
          </div>
          <div className="max-w-[68ch] leading-relaxed lg:col-span-7">
            <p>{p.description}</p>
            <p className="mt-3 text-muted">{p.impact}</p>
            <p className="mt-3 text-[15px] text-muted">{p.tags.join(", ")}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
