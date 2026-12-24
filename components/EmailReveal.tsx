"use client";

import { useState, useSyncExternalStore } from "react";

// The address is assembled in the browser, so the raw `user@domain` string never
// appears in the server-rendered HTML that scrapers read. Without JavaScript,
// visitors still see a readable obfuscated form.
const OBFUSCATED = "wikan.bme [at] outlook [dot] com";
const address = () => [["wikan", "bme"].join("."), ["outlook", "com"].join(".")].join("@");
const subscribe = () => () => {};

export default function EmailReveal({ className = "" }: { className?: string }) {
  const addr = useSyncExternalStore(subscribe, address, () => null);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address());
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {addr ? (
        <a href={`mailto:${addr}`} className={`link ${className}`}>
          {addr}
        </a>
      ) : (
        <span className={className}>{OBFUSCATED}</span>
      )}
      <button
        type="button"
        onClick={copy}
        className="min-h-11 border border-field-line px-4 text-[15px] font-medium transition-colors hover:border-on-field"
      >
        <span aria-live="polite">
          {status === "copied" ? "Copied" : status === "failed" ? "Couldn't copy, select it instead" : "Copy address"}
        </span>
      </button>
    </div>
  );
}
