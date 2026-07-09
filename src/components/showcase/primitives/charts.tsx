import { cn, cssVars } from "@/lib/utils";

type BarChartProps = {
  /** Bar heights as fractions 0..1. */
  values: readonly number[];
  /** Loop-time (s) the first bar starts growing. */
  at?: number;
  /** Delay between bars (s). */
  stagger?: number;
  className?: string;
  barClassName?: string;
};

export function BarChart({
  values,
  at = 0,
  stagger = 0.12,
  className,
  barClassName,
}: BarChartProps) {
  return (
    <div className={cn("flex h-full items-end gap-1", className)}>
      {values.map((value, i) => (
        <span
          key={i}
          className={cn(
            "sc sc-grow-y min-w-0 flex-1 rounded-sm",
            barClassName ?? "bg-(--pa)/70",
          )}
          style={{ height: "100%", ...cssVars({ "--v": value, "--at": `${at + i * stagger}s` }) }}
        />
      ))}
    </div>
  );
}

type SparklineProps = {
  /** Polyline points in a 100×40 viewBox. */
  points?: string;
  at?: number;
  className?: string;
};

export function Sparkline({
  points = "0,34 14,30 28,31 42,22 56,25 70,15 84,18 100,8",
  at = 0,
  className,
}: SparklineProps) {
  return (
    <svg
      viewBox="0 0 100 40"
      fill="none"
      preserveAspectRatio="none"
      className={cn("overflow-visible", className)}
    >
      <polyline
        points={points}
        pathLength={1}
        className="sc sc-draw"
        style={cssVars({ "--at": `${at}s` })}
        stroke="var(--pa)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

type ProgressBarProps = {
  /** Fill fraction 0..1. */
  value?: number;
  at?: number;
  className?: string;
  fillClassName?: string;
};

export function ProgressBar({
  value = 1,
  at = 0,
  className,
  fillClassName,
}: ProgressBarProps) {
  return (
    <div
      className={cn("h-1.5 overflow-hidden rounded-full bg-white/8", className)}
    >
      <div
        className={cn(
          "sc sc-grow-x h-full rounded-full",
          fillClassName ?? "bg-(--pa)",
        )}
        style={cssVars({ "--v": value, "--at": `${at}s` })}
      />
    </div>
  );
}

type ProgressRingProps = {
  /** Fill fraction 0..1. */
  value?: number;
  at?: number;
  size?: number;
  className?: string;
};

export function ProgressRing({
  value = 0.7,
  at = 0,
  size = 36,
  className,
}: ProgressRingProps) {
  return (
    <svg viewBox="0 0 36 36" width={size} height={size} className={className}>
      <circle
        cx="18"
        cy="18"
        r="15.5"
        fill="none"
        stroke="rgb(255 255 255 / 0.08)"
        strokeWidth="3"
      />
      <circle
        cx="18"
        cy="18"
        r="15.5"
        fill="none"
        pathLength={1}
        stroke="var(--pa)"
        strokeWidth="3"
        strokeLinecap="round"
        transform="rotate(-90 18 18)"
        className="sc sc-ring"
        style={cssVars({ "--v": value, "--at": `${at}s` })}
      />
    </svg>
  );
}
