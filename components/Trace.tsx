import { VIEW, type pulse } from "@/lib/signal";

// Stretches to its box; strokes keep their width. Ticks mark every detected beat.
export default function Trace({
  signal,
  strokeWidth = 2,
  className = "",
}: {
  signal: (typeof pulse)["raw"];
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
      preserveAspectRatio="none"
      className={`h-full w-full ${className}`}
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <path d={signal.path} strokeWidth={strokeWidth} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path
        d={signal.peaks.map((p) => `M${p.x} ${p.y - 22}v12`).join("")}
        strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
