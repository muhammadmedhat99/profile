import { cn } from "@/lib/utils";

type WindowProps = React.ComponentProps<"div"> & {
  title?: string;
};

/**
 * Glass app-window chrome used by every demo scene.
 * Positionless by design — callers MUST pass `absolute …` (or `relative`)
 * so the class can't collide with the base styles.
 */
export function Window({ title, className, children, ...props }: WindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-surface/95 shadow-[0_16px_48px_-16px_rgb(0_0_0/0.6)]",
        className,
      )}
      {...props}
    >
      {/* glass sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-transparent"
      />
      <div className="relative flex items-center gap-1.5 border-b border-white/5 bg-white/3 px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2 rounded-full bg-[#febc2e]/80" />
        <span className="size-2 rounded-full bg-[#28c840]/80" />
        {title && (
          <span className="ml-2 truncate text-[10px] font-medium text-faint">
            {title}
          </span>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
