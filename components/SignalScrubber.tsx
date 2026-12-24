"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

const START = 40;

export default function SignalScrubber({ raw, clean }: { raw: ReactNode; clean: ReactNode }) {
  const [split, setSplit] = useState(START);
  const [touched, setTouched] = useState(false);

  return (
    <div
      className="scrubber relative h-[clamp(200px,30vh,320px)] overflow-hidden"
      data-intro={touched ? undefined : ""}
      style={{ "--split": `${split}%` } as CSSProperties}
    >
      <div className="scrubber-raw absolute inset-0 text-on-field-muted">{raw}</div>
      <div className="scrubber-clean absolute inset-0 text-signal">{clean}</div>
      <input
        type="range"
        min={3}
        max={97}
        value={split}
        onChange={(e) => {
          setTouched(true);
          setSplit(Number(e.target.value));
        }}
        aria-label="Move the filter across the signal"
        aria-valuetext={`${split}% raw, ${100 - split}% filtered`}
        className="absolute inset-0 z-10 m-0 h-full w-full"
      />
      <div aria-hidden className="scrubber-handle pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-on-field">
        <span className="scrubber-grip absolute bottom-3 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-on-field text-ink">
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 1 1 6l5 5M16 1l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  );
}
