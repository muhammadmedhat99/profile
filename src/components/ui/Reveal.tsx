"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

type RevealProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Stagger delay in ms. */
  delay?: number;
  /** Rendered element — keeps markup semantic (e.g. list items). */
  as?: "div" | "li";
};

/** Fades + slides children up when scrolled into view. */
export function Reveal({
  as = "div",
  className,
  delay = 0,
  style,
  ...props
}: RevealProps) {
  // safe: only global attributes are exposed, valid on both div and li
  const Tag = as as "div";
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref}
      className={cn("reveal", className)}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
      {...props}
    />
  );
}
