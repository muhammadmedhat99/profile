export type ClassValue = string | number | false | null | undefined;

/** Joins truthy class names — lightweight clsx for our own call sites. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Typed helper for inline CSS custom properties (--at, --v, …). */
export function cssVars(
  vars: Record<`--${string}`, string | number>,
): React.CSSProperties {
  return vars as React.CSSProperties;
}
