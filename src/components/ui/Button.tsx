import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-accent-500 font-semibold text-background shadow-glow hover:bg-accent-600",
  ghost:
    "border border-border bg-surface text-foreground hover:border-accent-400 hover:text-accent-500",
} as const;

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-base",
} as const;

type ButtonOwnProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

type ButtonProps = ButtonOwnProps &
  (
    | ({ href: string } & React.ComponentPropsWithoutRef<"a">)
    | ({ href?: undefined } & React.ComponentPropsWithoutRef<"button">)
  );

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600",
    variants[variant],
    sizes[size],
    className,
  );

  if (props.href !== undefined) {
    return (
      <a className={classes} {...(props as React.ComponentPropsWithoutRef<"a">)} />
    );
  }
  return (
    <button
      className={classes}
      {...(props as React.ComponentPropsWithoutRef<"button">)}
    />
  );
}
