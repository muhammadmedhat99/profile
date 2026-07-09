import { cn, cssVars } from "@/lib/utils";

type FlowNodeProps = {
  icon: React.ReactNode;
  label: string;
  sub?: string;
  /** Loop-time (s) the node appears. */
  at?: number;
  /** Loop-time (s) the node lights up (accent flash). */
  flashAt?: number;
  /** Hold to loop end (sc-stay) instead of the rolling sc-in — for
      nodes inside a window that exits itself. */
  stay?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /** Optional effect overlay (e.g. OCR scan line), clipped to the node. */
  children?: React.ReactNode;
};

/** n8n-style workflow node — position it with absolute utilities. */
export function FlowNode({
  icon,
  label,
  sub,
  at = 0,
  flashAt,
  stay = false,
  className,
  style,
  children,
}: FlowNodeProps) {
  return (
    <div
      className={cn(
        "sc sc-flash absolute flex items-center gap-2 rounded-lg border border-white/10 bg-surface-muted/90 px-2.5 py-2 shadow-md",
        stay ? "sc-stay" : "sc-in",
        className,
      )}
      style={{
        ...cssVars({
          "--at": `${at}s`,
          ...(flashAt !== undefined && { "--flash-at": `${flashAt}s` }),
        }),
        ...style,
      }}
    >
      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-(--pa)/15 text-(--pa)">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="truncate text-[10px] leading-tight font-semibold">
          {label}
        </p>
        {sub && (
          <p className="truncate text-[9px] leading-tight text-faint">{sub}</p>
        )}
      </div>
      {children && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
          {children}
        </div>
      )}
    </div>
  );
}

/**
 * Dashed connector lines for a fixed-size (px) canvas. Paths are drawn in
 * the canvas's pixel coordinate system so Packets can share them 1:1.
 * Pass `ats` to fade each edge in at its own loop-time (workflow "generation").
 */
export function FlowEdges({
  paths,
  ats,
  className,
}: {
  paths: readonly string[];
  ats?: readonly number[];
  className?: string;
}) {
  return (
    <svg className={cn("absolute inset-0 size-full", className)} fill="none">
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          stroke="rgb(255 255 255 / 0.12)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className={ats ? "sc sc-stay" : undefined}
          style={ats ? cssVars({ "--at": `${ats[i]}s` }) : undefined}
        />
      ))}
    </svg>
  );
}

/** Glowing dot traveling along an SVG path (same px coordinates as FlowEdges). */
export function Packet({
  path,
  at,
  className,
}: {
  path: string;
  at: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "sc sc-travel absolute top-0 left-0 size-1.5 rounded-full bg-(--pa) shadow-[0_0_10px_2px_var(--pa)]",
        className,
      )}
      style={{
        offsetPath: `path("${path}")`,
        ...cssVars({ "--at": `${at}s` }),
      }}
    />
  );
}
