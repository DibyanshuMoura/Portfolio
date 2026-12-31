import Link from "next/link";
import { Suspense } from "react";
import { BoopAvatar } from "@/components/boop-avatar";
import { Container } from "@/components/container";
import { CopyEmail } from "@/components/copy-email";
import { Footer } from "@/components/footer";
import { LinkCard } from "@/components/link-card";
import { NowPlaying, NowPlayingSkeleton } from "@/components/now-playing";
import { ProjectCard } from "@/components/project-card";
import { SocialLinks } from "@/components/social-links";
import { TopBar } from "@/components/top-bar";
import { getLatestScrobble } from "@/lib/lastfm";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import profilePhoto from "../../Assets/profile-pixel.svg";

const OUTLINE_BUTTON =
  "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-input dark:bg-input/30 dark:hover:bg-input/50";

async function Listening() {
  return <NowPlaying initial={await getLatestScrobble()} />;
}

export default function Home() {
  return (
    <>
      <TopBar active="home" />

      <main id="main" className="flex-1">
        <div className="space-y-10 pt-8 pb-16">
          <Container>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <BoopAvatar
                  src={profilePhoto.src}
                  width={profilePhoto.width}
                  height={profilePhoto.height}
                />
                <div>
                  <h1 className="text-lg font-bold whitespace-nowrap sm:text-2xl">
                    {site.name}
                  </h1>
                  <p className="flex flex-wrap items-center gap-x-1 gap-y-1 text-base text-secondary">
                    <span>Engineer · AI/ML</span>
                    <span>·</span>
                    <CopyEmail />
                  </p>
                </div>
              </div>

              <p className="max-w-xl text-sm text-muted-foreground">
                {site.intro}
              </p>

              <Suspense fallback={<NowPlayingSkeleton />}>
                <Listening />
              </Suspense>

              <SocialLinks />
            </div>
          </Container>

          <Container>
            <section className="space-y-2">
              <div className="animate-in-up-on-view">
                <h2 className="text-xl font-bold">Projects</h2>
              </div>
              <div
                className="animate-in-up-on-view grid gap-3 sm:grid-cols-2"
                style={{ animationDelay: "0.05s" }}
              >
                {projects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
              <div
                className="animate-in-up-on-view flex justify-center pt-2"
                style={{ animationDelay: "0.1s" }}
              >
                <Link href="/builds" className={OUTLINE_BUTTON}>
                  Show all builds
                </Link>
              </div>
            </section>
          </Container>

          <Container>
            <section className="space-y-2">
              <div className="animate-in-up-on-view">
                <h2 className="text-2xl font-bold">Development</h2>
              </div>
              <div className="flex flex-col gap-2">
                <div
                  className="animate-in-up-on-view"
                  style={{ animationDelay: "0.05s" }}
                >
                  <LinkCard
                    href="/gear"
                    title="Gear"
                    description="Tools, devices, and software I use to get work done."
                  />
                </div>
              </div>
            </section>
          </Container>

          <Container>
            <section className="space-y-2">
              <div className="animate-in-up-on-view">
                <h2 className="text-2xl font-bold">Personal</h2>
              </div>
              <div className="flex flex-col gap-2">
                <div
                  className="animate-in-up-on-view"
                  style={{ animationDelay: "0.05s" }}
                >
                  <LinkCard
                    href="/activity"
                    title="Activity"
                    description="Books I've read and movies and series I've watched."
                  />
                </div>
              </div>
            </section>
          </Container>
        </div>
      </main>

      <Footer />
    </>
  );
}
