import { MousePointer2 } from "lucide-react";
import { cn, cssVars } from "@/lib/utils";

/** Animated "someone is using this" cursor — path defined per scene in showcase.css. */
export function Cursor({
  variant,
  className,
}: {
  variant: "shop" | "slides" | "hr" | "trav" | "chapter";
  className?: string;
}) {
  return (
    <span className={cn("sc-cursor", `sc-cursor-${variant}`, className)}>
      <MousePointer2 className="size-3.5 fill-white/90 text-white/90" />
    </span>
  );
}

type ToastProps = {
  at: number;
  icon: React.ReactNode;
  title: string;
  sub?: string;
  position?: "bottom" | "top";
  className?: string;
};

/** Notification that slides in at `at` and dismisses itself. */
export function Toast({
  at,
  icon,
  title,
  sub,
  position = "bottom",
  className,
}: ToastProps) {
  return (
    <div
      className={cn(
        "sc sc-toast absolute right-3 z-10 flex items-center gap-2 rounded-lg border border-white/10 bg-surface-muted/95 px-3 py-2 shadow-lg",
        position === "bottom" ? "bottom-3" : "top-3",
        className,
      )}
      style={cssVars({ "--at": `${at}s` })}
    >
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-(--pa)/15 text-(--pa)">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="truncate text-[10px] font-semibold text-foreground">
          {title}
        </p>
        {sub && <p className="truncate text-[9px] text-muted">{sub}</p>}
      </div>
    </div>
  );
}

type KpiCounterProps = {
  /** Target integer the counter climbs to. */
  to: number;
  at?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

/** Animated number count-up (CSS @property counter — decorative). */
export function KpiCounter({
  to,
  at = 0,
  prefix,
  suffix,
  className,
}: KpiCounterProps) {
  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      <span
        className="sc sc-count"
        style={cssVars({ "--sc-target": to, "--at": `${at}s` })}
      />
      {suffix}
    </span>
  );
}

/** Tiny status pill. */
export function Chip({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] font-semibold",
        className,
      )}
      {...props}
    />
  );
}

const AVATAR_COLORS = [
  "bg-[#7aa2f7]",
  "bg-[#a78bfa]",
  "bg-[#34d399]",
  "bg-[#fbbf24]",
  "bg-[#f472b6]",
];

/** Overlapping initials — implies a crowd of users. */
export function AvatarStack({
  names,
  className,
}: {
  names: readonly string[];
  className?: string;
}) {
  return (
    <div className={cn("flex -space-x-1.5", className)}>
      {names.map((name, i) => (
        <span
          key={name}
          className={cn(
            "flex size-5 items-center justify-center rounded-full text-[8px] font-bold text-background ring-2 ring-surface",
            AVATAR_COLORS[i % AVATAR_COLORS.length],
          )}
        >
          {name.charAt(0)}
        </span>
      ))}
    </div>
  );
}

type TableRowsProps = {
  rows: readonly (readonly string[])[];
  at?: number;
  stagger?: number;
  className?: string;
};

/** Data-table rows sliding in one after another. */
export function TableRows({
  rows,
  at = 0,
  stagger = 0.35,
  className,
}: TableRowsProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {rows.map((cells, i) => (
        <div
          key={i}
          className="sc sc-in flex items-center gap-2 rounded-md bg-white/4 px-2 py-1"
          style={cssVars({ "--at": `${at + i * stagger}s` })}
        >
          <span className="size-1 shrink-0 rounded-full bg-(--pa)/80" />
          {cells.map((cell, j) => (
            <span
              key={j}
              className={cn(
                "truncate text-[9px]",
                j === 0 ? "font-medium text-foreground/85" : "text-faint",
                j === cells.length - 1 && "ml-auto",
              )}
            >
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

type KanbanCardProps = {
  name: string;
  tag: string;
  at?: number;
  /** When set, the card moves by (mx, my) px mid-loop (sc-move2). */
  move?: { x: number; y: number; at: number };
  className?: string;
};

export function KanbanCard({ name, tag, at = 0, move, className }: KanbanCardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-white/8 bg-white/5 px-2 py-1.5 shadow-sm",
        move ? "sc sc-move2 relative z-10" : "sc sc-in",
        className,
      )}
      style={cssVars(
        move
          ? {
              "--at": `${move.at}s`,
              "--mx": `${move.x}px`,
              "--my": `${move.y}px`,
            }
          : { "--at": `${at}s` },
      )}
    >
      <div className="flex items-center gap-1.5">
        <span className="flex size-4 items-center justify-center rounded-full bg-(--pa)/20 text-[7px] font-bold text-(--pa)">
          {name.charAt(0)}
        </span>
        <p className="truncate text-[9px] font-medium text-foreground/90">
          {name}
        </p>
      </div>
      <p className="mt-1 truncate text-[8px] text-faint">{tag}</p>
    </div>
  );
}
