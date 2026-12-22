"use client";

import { useState } from "react";

export type GridProject = {
  slug: string;
  position: number;
  group: "ai" | "data" | "ml" | "cv" | "sw";
  title: string;
  description: string;
  category: string;
  tags: string[];
  impact: string;
  externalUrl: string | null;
  hasCaseStudy: boolean;
};

const FILTERS: { key: "all" | "ai" | "data" | "ml" | "cv" | "sw"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI & LLM" },
  { key: "data", label: "Data & Pipelines" },
  { key: "ml", label: "ML & Research" },
  { key: "cv", label: "Computer Vision" },
  { key: "sw", label: "Software & Apps" },
];

export default function PortfolioGrid({ projects }: { projects: GridProject[] }) {
  const [filter, setFilter] = useState<"all" | "ai" | "data" | "ml" | "cv" | "sw">("all");
  const shown = projects.filter((p) => filter === "all" || p.group === filter);

  return (
    <>
      {/* Header */}
      <section className="border-b border-border px-[clamp(18px,4vw,40px)] pt-[clamp(40px,6vw,80px)] pb-[clamp(28px,3vw,40px)]">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-live border border-border-strong px-[11px] py-1.5 rounded-[2px] mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-live" />
          Available for enterprise deployments
        </div>
        <h1 className="text-[clamp(34px,5.4vw,66px)] font-extrabold tracking-[-0.035em] m-0 leading-[0.98] max-w-[16ch]">Case studies &amp; engineering projects.</h1>
        <p className="max-w-[62ch] text-[clamp(15px,1.3vw,18px)] leading-[1.6] text-muted mt-[22px]">
          Production-grade engineering solutions, infrastructure optimizations, pipeline designs, and robust AI implementations deployed to solve real-world complexity.
        </p>
      </section>

      {/* Filters */}
      <div className="flex flex-wrap border-b border-border">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`border-r border-border font-mono text-[12px] px-[18px] py-[13px] transition-colors ${
              filter === f.key ? "bg-fg text-bg" : "bg-transparent text-muted hover:text-fg"
            }`}
          >
            {f.key === "all" ? `All · ${projects.length}` : f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] border-l border-border">
        {shown.map((p) => {
          const isExternal = !p.hasCaseStudy && !!p.externalUrl;
          const href = p.hasCaseStudy ? `/portfolio/${p.slug}` : (p.externalUrl ?? "#");
          return (
            <a
              key={p.slug}
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="group border-r border-b border-border px-[clamp(22px,2.4vw,30px)] py-[clamp(22px,2.4vw,30px)] flex flex-col min-h-[340px] hover:bg-surface transition-colors"
            >
              <div className="flex justify-between items-center mb-[18px]">
                <span className="font-mono text-[11px] text-subtle">{String(p.position).padStart(2, "0")}</span>
                <span className="font-mono text-[10.5px] text-muted">{isExternal ? "View on GitHub ↗" : "Read case ↗"}</span>
              </div>
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-accent mb-3">{p.category}</div>
              <h2 className="text-[17.5px] font-bold tracking-[-0.015em] leading-[1.22] m-0 mb-2.5 group-hover:text-accent transition-colors">{p.title}</h2>
              <p className="text-[12.5px] text-muted leading-[1.55] m-0 mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-[18px]">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono text-[10px] text-subtle border border-border px-[7px] py-[3px] rounded-[2px]">{t}</span>
                ))}
              </div>
              <div className="mt-auto border-t border-border pt-3.5">
                <div className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-accent mb-1.5">Key impact</div>
                <div className="text-[12.5px] text-fg leading-[1.5] font-medium">{p.impact}</div>
              </div>
            </a>
          );
        })}
      </div>
    </>
  );
}
