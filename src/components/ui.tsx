import Link from "next/link";
import type { ReactNode } from "react";

/** Circle-with-arrow icon used on the pill buttons in the design. */
export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <circle cx="10" cy="10" r="8.5" />
      <path d="M2 10h28M24 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PillButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-4 rounded-full bg-brand px-7 py-3 text-lg text-white shadow-sm transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {children}
      <ArrowIcon className="h-5 w-8" />
    </Link>
  );
}

/** Heading whose first letter (or a leading word) is in the brand colour, as in the design. */
export function AccentHeading({
  accent,
  rest,
  as: Tag = "h2",
  className = "",
  restAccent = false,
}: {
  accent: string;
  rest: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  restAccent?: boolean;
}) {
  return (
    <Tag className={`font-bold tracking-tight ${className}`}>
      <span className={restAccent ? "text-ink" : "text-brand"}>{accent}</span>
      <span className={restAccent ? "text-brand" : "text-ink"}>{rest}</span>
    </Tag>
  );
}

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-lg">
      <Link href="/" className="text-neutral-400 hover:text-brand">
        Home
      </Link>
      <span className="text-neutral-400"> / </span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

/** Decorative network-of-dots graphic from the design. */
export function Network({ className = "" }: { className?: string }) {
  const pts: [number, number, number][] = [
    [20, 20, 9], [70, 60, 4], [150, 30, 3], [110, 110, 5], [190, 90, 3],
    [40, 140, 3], [170, 160, 6], [230, 40, 3], [250, 130, 3], [90, 190, 3],
  ];
  const edges = [
    [0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 6], [2, 7], [7, 8], [6, 8], [5, 9], [9, 6], [0, 2],
  ];
  return (
    <svg viewBox="0 0 270 210" className={`pointer-events-none ${className}`} aria-hidden>
      {edges.map(([a, b], i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#d4d4d4" strokeWidth="1.2" />
      ))}
      {pts.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#a5511d" />
      ))}
    </svg>
  );
}

export function DottedDivider({ side }: { side: "left" | "right" }) {
  return (
    <div className={`flex items-center ${side === "right" ? "flex-row-reverse" : ""}`} aria-hidden>
      <div className="dotted-rule w-1/3" />
      <div className="h-4 w-4 shrink-0 rounded-full bg-brand" />
    </div>
  );
}
