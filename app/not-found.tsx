import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Page not found" };

// Covers unmatched URLs and notFound() from /portfolio/[slug] and /blog/[slug],
// so a stale or mistyped link still offers a way back into the site.
export default function NotFound() {
  return (
    <PageHeader title="No signal here.">
      <p>This page doesn&apos;t exist. The link may be out of date, or the page may have moved.</p>
      <p className="mt-7 flex flex-wrap gap-x-8 font-semibold text-fg">
        <Link href="/portfolio" className="link inline-flex min-h-11 items-center">See all work</Link>
        <Link href="/blog" className="link inline-flex min-h-11 items-center">Read the writing</Link>
        <Link href="/" className="link inline-flex min-h-11 items-center">Go to the home page</Link>
      </p>
    </PageHeader>
  );
}
