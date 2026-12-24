import type { ReactNode } from "react";
import { pulse } from "@/lib/signal";
import Trace from "./Trace";

function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="m-0 flex h-full flex-col justify-between gap-6 bg-surface p-[clamp(20px,2.6vw,36px)]">
      <div className="flex grow flex-col justify-center">{children}</div>
      <figcaption className="text-sm leading-snug text-muted">{caption}</figcaption>
    </figure>
  );
}

export function LatencyFigure() {
  const bars = [
    { label: "External cloud API", seconds: 3.6, fill: "bg-muted" },
    { label: "Local Qwen model", seconds: 1.1, fill: "bg-accent" },
  ];
  return (
    <Figure caption="Response time per request, before and after. Bars are to scale.">
      <dl className="flex flex-col gap-7">
        {bars.map((b) => (
          <div key={b.label}>
            <dt className="text-[15px] text-muted">{b.label}</dt>
            <dd className="m-0">
              <span className="text-[clamp(40px,5vw,68px)] font-bold leading-[1.1] tracking-[-0.04em]">
                {b.seconds} s
              </span>
              <span className={`mt-1.5 block h-3 ${b.fill}`} style={{ width: `${(b.seconds / 3.6) * 100}%` }} />
            </dd>
          </div>
        ))}
      </dl>
    </Figure>
  );
}

export function NetworkFigure() {
  const steps = ["Records and billing documents", "n8n intake", "LangChain and PostgreSQL retrieval", "Hospital management system"];
  return (
    <Figure caption="The path a document takes. No step sits outside the hospital network.">
      <div className="border-2 border-accent p-4 sm:p-5">
        <p className="mb-4 text-[15px] font-semibold text-accent">Hospital network</p>
        <ol className="flex flex-col">
          {steps.map((s, i) => (
            <li key={s} className="relative flex items-center gap-3.5 pb-4 text-[15px] leading-snug last:pb-0">
              {i < steps.length - 1 && <span className="absolute left-[5px] top-1/3 h-full w-0.5 bg-line" aria-hidden />}
              <span className="relative h-3 w-3 shrink-0 bg-fg" aria-hidden />
              {s}
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-3 border-2 border-dashed border-line px-4 py-2.5 text-[15px] text-muted sm:px-5">
        Public AI services: not connected
      </p>
    </Figure>
  );
}

export function PulseFigure() {
  return (
    <Figure caption="How a pulse sensor sees heartbeats. Synthetic signal, not patient data.">
      <div className="relative -mx-[clamp(20px,2.6vw,36px)] h-44 overflow-hidden text-accent">
        {/* Wider than its box, so about five beats fill the frame. */}
        <div className="absolute inset-y-0 left-0 w-[280%]">
          <Trace signal={pulse.clean} strokeWidth={3} />
        </div>
      </div>
    </Figure>
  );
}

export function WarehouseFigure() {
  const label = "mt-4 block text-sm leading-snug sm:text-[15px]";
  return (
    <Figure caption="Changes stream in as they happen, so reports don't wait for a heavy batch reload.">
      <div className="grid grid-cols-[1fr_auto_1.3fr_auto_1fr] items-start gap-2 text-center sm:gap-3">
        <div>
          <div className="flex h-28 flex-col justify-between" aria-hidden>
            {[0, 1, 2].map((i) => <span key={i} className="h-7 border-2 border-muted" />)}
          </div>
          <span className={label}>Separate systems</span>
        </div>
        <Flow />
        <div>
          <svg viewBox="0 0 120 112" className="mx-auto h-28 w-full" aria-hidden>
            <path d="M22 16 60 56 98 16M22 96l38-40 38 40" className="stroke-line" strokeWidth="2.5" fill="none" />
            {[[8, 4], [84, 4], [8, 84], [84, 84]].map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="28" height="24" className="fill-fg" />
            ))}
            <rect x="40" y="38" width="40" height="36" className="fill-accent" />
          </svg>
          <span className={label}>Star-schema warehouse</span>
        </div>
        <Flow />
        <div>
          <div className="flex h-28 items-end justify-center gap-1.5 border-b-2 border-muted" aria-hidden>
            {["h-1/3", "h-3/5", "h-4/5"].map((h) => <span key={h} className={`w-1/5 bg-muted ${h}`} />)}
          </div>
          <span className={label}>Reports</span>
        </div>
      </div>
    </Figure>
  );
}

function Flow() {
  return (
    <svg viewBox="0 0 20 112" className="h-28 w-4 text-accent sm:w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M1 56h17M12 49l7 7-7 7" />
    </svg>
  );
}

export function CohortFigure() {
  return (
    <Figure caption="The study's 69 subjects. The 21 filled in orange were diagnosed with type 2 diabetes.">
      <div className="mx-auto grid w-full max-w-[420px] grid-cols-12 gap-[clamp(5px,0.7vw,10px)]" aria-hidden>
        {Array.from({ length: 69 }, (_, i) => (
          <span key={i} className={`aspect-square rounded-full ${i < 21 ? "bg-accent" : "border-2 border-muted"}`} />
        ))}
      </div>
    </Figure>
  );
}
