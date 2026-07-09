import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="About" title={site.about.title} />

          <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {site.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="text-sm text-faint sm:text-base">
              {site.education.degree} — {site.education.school}
            </p>
          </div>
        </Reveal>

        <Reveal delay={150} className="mt-14 grid gap-4 sm:grid-cols-3">
          {site.stats.map((stat) => (
            <Card key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-3xl font-bold text-accent-600 sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-muted">
                {stat.label}
              </p>
            </Card>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
