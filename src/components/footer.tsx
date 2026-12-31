import Link from "next/link";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  XIcon,
} from "@/components/icons";
import { Container } from "@/components/container";
import { site } from "@/lib/site";

const NAV_LINKS: readonly {
  href: string;
  label: string;
  external?: boolean;
}[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/activity", label: "Activity" },
  { href: "/gear", label: "Gear" },
  { href: site.resume, label: "Resume", external: true },
];

const CONNECT: readonly {
  href: string;
  label: string;
  Icon: typeof XIcon;
  external: boolean;
}[] = [
  { href: site.links.x, label: "X", Icon: XIcon, external: true },
  {
    href: site.links.linkedin,
    label: "LinkedIn",
    Icon: LinkedinIcon,
    external: true,
  },
  {
    href: site.links.github,
    label: "Github",
    Icon: GithubIcon,
    external: true,
  },
  {
    href: `mailto:${site.links.email}`,
    label: "Email",
    Icon: MailIcon,
    external: false,
  },
];

export function Footer() {
  return (
    <footer
      data-site-chrome=""
      className="border-t border-border bg-muted/30"
    >
      <Container className="py-12">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Navigate
            </p>
            <nav className="flex flex-wrap gap-x-6 gap-y-1">
              {NAV_LINKS.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Connect
            </p>
            <div className="flex flex-wrap gap-2">
              {CONNECT.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                >
                  <link.Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-8 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <p className="text-sm text-muted-foreground">
              © 2026 {site.name}. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Last updated Dec 30, 2026
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
