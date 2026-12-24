import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { articles } from "@/lib/articles";
import { monthYear } from "@/lib/format";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Writing",
  "Notes by Wikan Priambudi on workflow automation, AI integration and software architecture.",
  "/blog",
);

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Writing">
        <p>Notes on automation, AI integration and the decisions behind them.</p>
      </PageHeader>
      <ul className="shell pb-[clamp(72px,9vw,136px)]">
        {articles.map((a) => (
          <li key={a.slug} className="group relative grid gap-x-16 gap-y-3 border-t border-line py-9 lg:grid-cols-12">
            <p className="text-muted lg:col-span-4">
              {monthYear(a.date)}, {a.readingTime}
            </p>
            <div className="lg:col-span-8">
              <h2 className="text-[clamp(26px,3vw,42px)] font-bold leading-[1.1] tracking-[-0.03em]">
                <Link href={`/blog/${a.slug}`} className="decoration-accent decoration-2 underline-offset-[0.18em] after:absolute after:inset-0 group-hover:underline">
                  {a.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-muted">{a.excerpt}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
