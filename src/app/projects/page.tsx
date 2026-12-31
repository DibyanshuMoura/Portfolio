import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { ProjectCard } from "@/components/project-card";
import { TopBar } from "@/components/top-bar";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Dibyanshu Moura — a GitHub analytics platform and an accountless lost-and-found engine where AI reads found-item photos and both sides confirm matches.",
};

export default function ProjectsPage() {
  return (
    <>
      <TopBar active="projects" />

      <main id="main" className="flex-1">
        <Container>
          <section className="space-y-8 pt-8 pb-12">
            <div className="animate-in-up">
              <h1 className="text-2xl font-bold">Projects</h1>
              <p className="text-secondary text-xs md:text-base">
                Things I have built.
              </p>
            </div>

            <h2 className="sr-only">Projects</h2>
            <div
              className="animate-in-up grid gap-3 sm:grid-cols-2"
              style={{ animationDelay: "0.05s" }}
            >
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        </Container>
      </main>

      <Footer />
    </>
  );
}
