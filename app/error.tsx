"use client";

import { useEffect } from "react";
import PageHeader from "@/components/PageHeader";

// Mostly reached when the project database can't be read.
export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => console.error(error), [error]);

  return (
    <PageHeader title="This page didn’t load.">
      <p>Something failed on my side, most likely the project database. Trying again usually fixes it, and my contact details are below.</p>
      <button type="button" onClick={() => unstable_retry()} className="mt-7 min-h-12 bg-fg px-6 font-semibold text-bg">
        Try again
      </button>
    </PageHeader>
  );
}
