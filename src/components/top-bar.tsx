import Link from "next/link";
import { Container } from "@/components/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

type PageKey = "home" | "builds" | "activity" | "gear";

const NAV: readonly {
  href: string;
  label: string;
  page?: PageKey;
  external?: boolean;
}[] = [
  { href: "/", label: "Home", page: "home" },
  { href: "/builds", label: "Builds", page: "builds" },
  { href: "/activity", label: "Activity", page: "activity" },
  { href: "/gear", label: "Gear", page: "gear" },
  { href: site.resume, label: "Resume", external: true },
];

export function TopBar({ active }: { active?: PageKey } = {}) {
  return (
    <header
      data-site-chrome=""
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <Container className="flex h-14 items-center justify-between">
        <nav
          aria-label="Main"
          className="flex items-center gap-2 text-xs font-medium sm:gap-6 sm:text-sm"
        >
          {NAV.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active === item.page ? "page" : undefined}
                className="text-secondary transition-colors"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
