import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden pt-16">
      <div aria-hidden className="absolute inset-0 -z-10">
        {/* subtle grid, faded out radially */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[64px_64px] opacity-25 mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        {/* accent glows */}
        <div className="absolute -top-40 right-[-10%] size-128 rounded-full bg-accent-500/10 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-15%] size-112 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <Container className="py-24 sm:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-4 py-1.5 text-xs font-medium text-accent-500 sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-accent-600" />
            </span>
            {site.availability}
          </span>

          <h1 className="mt-8 font-display text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {site.hero.headlineLead}{" "}
            <span className="bg-linear-to-r from-accent-500 to-secondary bg-clip-text text-transparent">
              {site.hero.headlineHighlight}
            </span>{" "}
            {site.hero.headlineTrail}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-xl">
            {site.hero.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#projects" size="lg">
              View my work
              <ArrowRight className="size-4" />
            </Button>
            <Button href="#contact" variant="ghost" size="lg">
              Get in touch
            </Button>
          </div>

          <p className="mt-10 inline-flex items-center gap-2 text-sm text-faint">
            <MapPin className="size-4" />
            {site.location} · working with teams worldwide
          </p>
        </div>
      </Container>
    </section>
  );
}
