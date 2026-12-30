import type { Metadata } from "next";
import { ActivityList } from "@/components/activity-list";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { TopBar } from "@/components/top-bar";
import { books } from "@/lib/reads";
import { watchedFilms, watchedSeries } from "@/lib/watches";

export const metadata: Metadata = {
  title: "Activity",
  description:
    "Books Dibyanshu Moura has read and the movies and series he has watched, with IMDb ratings.",
};

export default function ActivityPage() {
  return (
    <>
      <TopBar active="activity" />

      <main id="main" className="flex-1">
        <Container>
          <section className="space-y-4 pt-8 pb-12">
            <div className="animate-in-up pb-8">
              <h1 className="text-2xl font-bold tracking-tight">Activity</h1>
              <p className="max-w-2xl text-secondary">
                Books I have read and the movies and series I have watched.
              </p>
            </div>

            <div
              className="animate-in-up"
              style={{ animationDelay: "0.05s" }}
            >
              <div
                role="none"
                className="h-px w-full shrink-0 bg-border"
              />
            </div>

            <div className="animate-in-up" style={{ animationDelay: "0.1s" }}>
              <ActivityList
                books={books}
                films={watchedFilms}
                series={watchedSeries}
              />
            </div>
          </section>
        </Container>
      </main>

      <Footer />
    </>
  );
}
