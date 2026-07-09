"use client";

import { Badge } from "@/components/ui/Badge";
import { usePointerTilt } from "@/hooks/usePointerTilt";
import type { Project } from "@/content/projects";
import { cn, cssVars } from "@/lib/utils";

type ProjectStageProps = {
  project: Project;
  index: number;
  total: number;
  active: boolean;
  moving: boolean;
  /** Position relative to the active panel (-2..2). */
  offset: number;
  children: React.ReactNode;
};

export function ProjectStage({
  project,
  index,
  total,
  active,
  moving,
  offset,
  children,
}: ProjectStageProps) {
  const tiltRef = usePointerTilt<HTMLDivElement>();

  return (
    <div
      className={cn(
        "sc-panel w-full shrink-0",
        moving && "sc-panel-moving",
        active ? "opacity-100" : "opacity-0",
      )}
      style={cssVars({
        "--pa": project.accent,
        "--panel-rot": offset === 0 ? "0deg" : offset > 0 ? "-3deg" : "3deg",
      })}
      aria-hidden={!active}
      inert={!active}
      data-sc-paused={active ? undefined : ""}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        {/* demo stage */}
        <div
          className="sc-parallax"
          style={{ transform: `translateX(${offset * -10}%)` }}
        >
          <div ref={tiltRef} className="sc-tilt">
            <div
              className="sc-stage relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-surface/60 sm:aspect-16/10"
              style={{
                boxShadow: `0 0 0 1px color-mix(in srgb, ${project.accent} 18%, transparent), 0 24px 80px -28px color-mix(in srgb, ${project.accent} 35%, transparent)`,
              }}
            >
              {/* stage backdrop */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(80% 70% at 30% 0%, color-mix(in srgb, ${project.accent} 9%, transparent), transparent 65%)`,
                }}
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.025)_1px,transparent_1px)] bg-size-[36px_36px]"
              />
              {/* the live demo */}
              <div aria-hidden className="absolute inset-0">
                {children}
              </div>
            </div>
          </div>
        </div>

        {/* info rail — the real content */}
        <div className="min-w-0">
          <p className="font-display text-xs font-bold tracking-widest text-(--pa) sm:text-sm">
            {String(index + 1).padStart(2, "0")}
            <span className="text-faint"> / {String(total).padStart(2, "0")}</span>
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-2 text-base font-medium text-(--pa) sm:text-lg">
            {project.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>
          {project.role && (
            <p className="mt-4 text-xs text-faint sm:text-sm">
              Role · <span className="font-medium text-foreground/85">{project.role}</span>
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
