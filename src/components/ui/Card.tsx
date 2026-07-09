import { cn } from "@/lib/utils";

type CardProps = React.ComponentProps<"div"> & {
  /** Adds lift + accent glow on hover — for interactive cards. */
  hover?: boolean;
};

export function Card({ className, hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface p-6 shadow-card",
        hover &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-accent-200 hover:shadow-card-hover",
        className,
      )}
      {...props}
    />
  );
}
