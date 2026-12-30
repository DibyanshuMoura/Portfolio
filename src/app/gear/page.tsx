import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import {
  GithubIcon,
  LinkIcon,
  MonitorIcon,
  TerminalIcon,
} from "@/components/icons";
import { SetupCarousel } from "@/components/setup-carousel";
import { TopBar } from "@/components/top-bar";
import { configRepo, gear, setupShots } from "@/lib/gear";

export const metadata: Metadata = {
  title: "Gear",
  description:
    "Screenshots of the running desktop and the hardware and software Dibyanshu Moura builds on — laptop, CPU, GPU, OS, terminal, editor, and config files.",
};

const GROUP_ICON: Record<string, React.ReactNode> = {
  hardware: <MonitorIcon className="size-4" />,
  software: <TerminalIcon className="size-4" />,
};

export default function GearPage() {
  return (
    <>
      <TopBar active="gear" />

      <main id="main" className="flex-1">
        <Container>
          <section className="space-y-4 pt-8 pb-12">
            <div className="animate-in-up flex items-start justify-between gap-4 pb-8">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Gear</h1>
                <p className="max-w-2xl text-secondary">
                  The desktop, hardware and software I build on.
                </p>
              </div>
              <a
                href={configRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center gap-2 text-sm text-secondary transition-colors hover:text-foreground"
              >
                <GithubIcon className="size-4" />
                config
              </a>
            </div>

            <div
              className="animate-in-up"
              style={{ animationDelay: "0.05s" }}
            >
              <div role="none" className="h-px w-full shrink-0 bg-border" />
            </div>

            <div
              className="animate-in-up pb-4"
              style={{ animationDelay: "0.1s" }}
            >
              <SetupCarousel shots={setupShots} />
            </div>

            <div className="flex flex-col gap-12 pt-4">
              {gear.map((group, index) => (
                <section
                  key={group.title}
                  className="animate-in-up space-y-4"
                  style={{ animationDelay: `${150 + index * 80}ms` }}
                >
                  <div className="flex items-center gap-2">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
                      {GROUP_ICON[group.title] ?? (
                        <TerminalIcon className="size-4" />
                      )}
                    </span>
                    <h2 className="text-2xl font-semibold">{group.title}</h2>
                  </div>

                  <div className="flex flex-col text-[13px]">
                    {group.entries.map((entry) => (
                      <div
                        key={entry.label}
                        className="group/item flex items-center border-b border-border/40 py-3 last:border-0"
                      >
                        <span className="flex w-full items-center gap-6 sm:gap-12">
                          <span className="w-25 shrink-0 text-xs font-medium tracking-wider text-muted-foreground sm:w-40">
                            {entry.label}
                          </span>
                          <span className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
                            {entry.values.map((value) =>
                              value.href ? (
                                <a
                                  key={value.text}
                                  href={value.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group inline-flex min-w-0 items-center gap-2 text-sm text-secondary no-underline hover:underline"
                                >
                                  <span className="wrap-anywhere">
                                    {value.text}
                                  </span>
                                  <span className="shrink-0">
                                    <LinkIcon className="size-4 text-secondary" />
                                  </span>
                                </a>
                              ) : (
                                <span
                                  key={value.text}
                                  className="inline-flex min-w-0 items-center gap-2 text-sm text-foreground"
                                >
                                  <span className="wrap-anywhere">
                                    {value.text}
                                  </span>
                                </span>
                              ),
                            )}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>
        </Container>
      </main>

      <Footer />
    </>
  );
}
