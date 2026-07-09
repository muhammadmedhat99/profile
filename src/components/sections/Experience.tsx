import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Five years of shipping for real users"
            description="From first production role to leading frontend architecture."
          />
        </Reveal>

        <ol className="relative mt-16 max-w-3xl space-y-14 border-l-2 border-border pl-8 sm:pl-10">
          {experience.map((item) => (
            <Reveal
              as="li"
              key={`${item.company}-${item.period}`}
              className="relative"
            >
              {/* timeline dot */}
              <span
                aria-hidden
                className="absolute top-1.5 -left-10.25 flex size-4 items-center justify-center rounded-full border-2 border-accent-500 bg-background sm:-left-12.25"
              >
                <span className="size-1.5 rounded-full bg-accent-500" />
              </span>

              <p className="text-xs font-semibold tracking-wide text-accent-600 uppercase sm:text-sm">
                {item.period}
                <span className="font-medium text-faint normal-case">
                  {" "}
                  · {item.location}
                </span>
              </p>
              <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">
                {item.role}
                <span className="text-muted"> · {item.company}</span>
              </h3>
              <p className="mt-3 text-sm text-muted sm:text-base">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-muted sm:text-base">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-400"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
