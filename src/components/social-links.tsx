"use client";

import { useState } from "react";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  XIcon,
} from "@/components/icons";
import { TooltipBubble } from "@/components/tooltip-bubble";
import { site } from "@/lib/site";

const SOCIALS = [
  { label: "X", href: site.links.x, Icon: XIcon, external: true },
  {
    label: "LinkedIn",
    href: site.links.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  { label: "Github", href: site.links.github, Icon: GithubIcon, external: true },
  { label: "Email", href: `mailto:${site.links.email}`, Icon: MailIcon, external: false },
] as const;

export function SocialLinks() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="my-0 flex flex-wrap gap-0.5">
      {SOCIALS.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          data-state={open === label ? "delayed-open" : "closed"}
          data-slot="tooltip-trigger"
          onMouseEnter={() => setOpen(label)}
          onMouseLeave={() => setOpen((current) => (current === label ? null : current))}
          onFocus={() => setOpen(label)}
          onBlur={() => setOpen((current) => (current === label ? null : current))}
          className="relative flex items-center gap-2 text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="size-6" aria-hidden="true">
            <Icon className="size-5" />
          </span>
          <span className="sr-only">{label}</span>
          {open === label ? <TooltipBubble label={label} side="top" /> : null}
        </a>
      ))}
    </div>
  );
}
