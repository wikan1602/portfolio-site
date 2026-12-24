import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/articles";
import { monthYear } from "@/lib/format";
import { jsonLd, pageMeta, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => articles.find((a) => a.slug === slug);

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = find(slug);
  if (!article) return { title: "Article not found" };
  return pageMeta(article.title, article.excerpt, `/blog/${slug}`);
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = find(slug);
  if (!article) notFound();

  return (
    <article className="shell pb-[clamp(72px,9vw,136px)] pt-[clamp(28px,4vw,56px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@type": "BlogPosting",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          author: { "@type": "Person", name: site.name, url: site.url },
          url: `${site.url}/blog/${slug}`,
        })}
      />
      <Link href="/blog" className="link inline-flex min-h-11 items-center font-medium text-muted">
        All writing
      </Link>
      <h1 className="mt-5 max-w-[20ch] text-[clamp(34px,5vw,68px)] font-bold leading-[1.02] tracking-[-0.04em]">{article.title}</h1>
      <p className="mt-6 text-muted">
        <time dateTime={article.date}>{monthYear(article.date)}</time>, {article.readingTime}
      </p>

      <div className="mt-[clamp(40px,5vw,72px)] flex max-w-[66ch] flex-col gap-12 font-serif text-[clamp(19px,1.5vw,21px)] leading-[1.7] lg:ml-[33%]">
        {article.body.map((section, i) => (
          <section key={section.heading ?? i} className="flex flex-col gap-5">
            {section.heading && (
              <h2 className="font-sans text-[clamp(23px,2.2vw,30px)] font-bold leading-[1.15] tracking-[-0.025em]">{section.heading}</h2>
            )}
            {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-6 text-muted marker:text-accent">
                {section.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
