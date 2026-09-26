import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Wikan",
};

// Covers unmatched URLs and notFound() from /portfolio/[slug] and /blog/[slug],
// so a stale or mistyped link still offers a way back into the site.
export default function NotFound() {
  return (
    <section className="border-b border-border px-[clamp(18px,4vw,40px)] pt-[clamp(40px,6vw,80px)] pb-[clamp(44px,6vw,72px)]">
      <div className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-accent mb-4">404 / Not found</div>
      <h1 className="text-[clamp(34px,5.4vw,66px)] font-extrabold tracking-[-0.035em] m-0 leading-[0.98] max-w-[16ch]">
        This page doesn&apos;t exist.
      </h1>
      <p className="max-w-[56ch] text-[clamp(15px,1.3vw,18px)] leading-[1.6] text-muted mt-[22px] mb-0">
        The link may be outdated, or a case study or article may have moved. Everything that&apos;s published is listed on the pages below.
      </p>
      <div className="flex flex-wrap gap-3 mt-[clamp(28px,4vw,40px)]">
        <Link href="/portfolio" className="inline-flex items-center min-h-11 bg-fg text-bg text-[14.5px] font-semibold px-[22px] rounded-[2px] hover:opacity-90 transition-opacity">
          Browse all work
        </Link>
        <Link href="/blog" className="inline-flex items-center min-h-11 border border-border-strong text-fg text-[14.5px] font-medium px-[22px] rounded-[2px] hover:border-fg transition-colors">
          Read the journal
        </Link>
        <Link href="/" className="inline-flex items-center min-h-11 text-muted text-[14.5px] font-medium px-2 hover:text-fg transition-colors">
          Back to home
        </Link>
      </div>
    </section>
  );
}
