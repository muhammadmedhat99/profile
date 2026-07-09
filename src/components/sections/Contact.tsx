import { Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

const socials = [
  { label: "GitHub", href: site.social.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-glow sm:px-16 sm:py-24">
          {/* decorative glows */}
          <div aria-hidden className="absolute inset-0">
            <div className="absolute -top-24 left-1/4 size-72 rounded-full bg-accent-500/10 blur-3xl" />
            <div className="absolute -bottom-24 right-1/4 size-72 rounded-full bg-secondary/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.03)_1px,transparent_1px)] bg-size-[48px_48px]" />
          </div>

          <Reveal className="relative mx-auto max-w-2xl">
            <span className="text-xs font-semibold tracking-widest text-accent-500 uppercase sm:text-sm">
              Contact
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="bg-linear-to-r from-accent-500 to-secondary bg-clip-text text-transparent">
                great together
              </span>
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Have a project in mind, or a team that needs a senior frontend
              hand? My inbox is always open.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-500 px-7 font-semibold text-background transition-colors hover:bg-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
              >
                <Mail className="size-4" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phone}`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-surface-muted px-7 font-medium text-foreground transition-colors hover:border-accent-400 hover:text-accent-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
              >
                <Phone className="size-4" />
                {site.phoneDisplay}
              </a>
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full border border-border p-3 text-muted transition-colors hover:border-accent-400 hover:text-accent-500"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
