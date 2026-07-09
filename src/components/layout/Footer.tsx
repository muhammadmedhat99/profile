import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { site } from "@/content/site";

const links = [
  { label: "GitHub", href: site.social.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. Built with Next.js &
          Tailwind CSS.
        </p>
        <div className="flex items-center gap-1">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="rounded-full p-2.5 text-muted transition-colors hover:bg-surface-muted hover:text-accent-500"
            >
              <Icon className="size-5" />
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
