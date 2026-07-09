import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-muted",
        className,
      )}
      {...props}
    />
  );
}
