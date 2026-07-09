"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectStage } from "@/components/showcase/ProjectStage";
import { ChapterGDemo } from "@/components/showcase/demos/ChapterGDemo";
import { CommerceDemo } from "@/components/showcase/demos/CommerceDemo";
import { HrDemo } from "@/components/showcase/demos/HrDemo";
import { LmsDemo } from "@/components/showcase/demos/LmsDemo";
import { RpaDemo } from "@/components/showcase/demos/RpaDemo";
import { SlidesDemo } from "@/components/showcase/demos/SlidesDemo";
import { TravwareDemo } from "@/components/showcase/demos/TravwareDemo";
import { projects, type ProjectId } from "@/content/projects";
import { useAnimationPause } from "@/hooks/useAnimationPause";
import { cn } from "@/lib/utils";

const DEMOS: Record<ProjectId, React.ComponentType> = {
  rpa: RpaDemo,
  slides: SlidesDemo,
  lms: LmsDemo,
  commerce: CommerceDemo,
  hr: HrDemo,
  travware: TravwareDemo,
  chapterg: ChapterGDemo,
};

/** Arrow control with a subtle magnetic pull toward the cursor. */
function MagneticButton({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ref = useRef<HTMLButtonElement>(null);

  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || props.disabled) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `translate(${x * 6}px, ${y * 6}px)`;
  };
  const onPointerLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <button
      ref={ref}
      type="button"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn(
        "flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-[color,border-color,opacity] duration-200 hover:border-accent-400 hover:text-accent-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 disabled:pointer-events-none disabled:opacity-35",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Projects() {
  const [active, setActive] = useState(0);
  const [moving, setMoving] = useState(false);
  const pauseRef = useAnimationPause<HTMLDivElement>();
  const swipeStart = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(projects.length - 1, next));
      if (clamped === active) return;
      setActive(clamped);
      setMoving(true);
    },
    [active],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(active - 1);
    }
  };

  const onPointerDown = (event: React.PointerEvent) => {
    swipeStart.current = event.clientX;
  };
  const onPointerUp = (event: React.PointerEvent) => {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) > 50) go(active + (delta < 0 ? 1 : -1));
  };

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32">
      {/* ambient backdrop shifting to the active project's accent */}
      {projects.map((project, i) => (
        <div
          key={project.id}
          aria-hidden
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            i === active ? "opacity-100" : "opacity-0",
          )}
          style={{
            background: `radial-gradient(55% 45% at 70% 15%, color-mix(in srgb, ${project.accent} 8%, transparent), transparent 70%)`,
          }}
        />
      ))}

      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Live product showcases"
            description="Enterprise products I've helped build — each rendered as a running demo, not a screenshot."
          />
        </Reveal>

        <Reveal delay={150}>
          {/* controls */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Select a project"
            >
              {projects.map((project, i) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === active}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors duration-300 sm:px-3.5 sm:py-1.5 sm:text-xs md:text-sm",
                    i === active
                      ? "border-transparent text-background"
                      : "border-border text-muted hover:border-accent-400 hover:text-foreground",
                  )}
                  style={
                    i === active ? { backgroundColor: project.accent } : undefined
                  }
                >
                  {project.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2.5">
              <MagneticButton
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label="Previous project"
              >
                <ArrowLeft className="size-5" />
              </MagneticButton>
              <MagneticButton
                onClick={() => go(active + 1)}
                disabled={active === projects.length - 1}
                aria-label="Next project"
              >
                <ArrowRight className="size-5" />
              </MagneticButton>
            </div>
          </div>

          {/* viewport */}
          <div
            ref={pauseRef}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            aria-roledescription="carousel"
            aria-label="Project showcases"
            className="mt-10 touch-pan-y overflow-hidden rounded-3xl outline-none select-none perspective-[1600px] focus-visible:ring-2 focus-visible:ring-accent-500/60"
          >
            <div
              className="sc-track"
              style={{ transform: `translateX(-${active * 100}%)` }}
              onTransitionEnd={(event) => {
                if (
                  event.target === event.currentTarget &&
                  event.propertyName === "transform"
                ) {
                  setMoving(false);
                }
              }}
            >
              {projects.map((project, i) => {
                const Demo = DEMOS[project.id];
                return (
                  <ProjectStage
                    key={project.id}
                    project={project}
                    index={i}
                    total={projects.length}
                    active={i === active}
                    moving={moving}
                    offset={i - active}
                  >
                    <Demo />
                  </ProjectStage>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
