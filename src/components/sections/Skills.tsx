import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="bg-surface-muted/50 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="The toolkit behind the work"
            description="Technologies and practices I reach for to ship fast, maintainable products."
          />
        </Reveal>

        <Reveal delay={150} className="mt-14 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <Card key={group.title} hover>
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <group.icon className="size-5" />
                </span>
                <h3 className="font-display text-base font-semibold sm:text-lg">
                  {group.title}
                </h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
