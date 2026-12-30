import type { Project } from "@/lib/projects";
import { ArrowRightIcon } from "@/components/icons";

export function ProjectCard({ project }: { project: Project }) {
  const live = project.links.find((link) =>
    link.label.toLowerCase().includes("live"),
  );
  const primary = live ?? project.links[0];

  return (
    <a
      id={project.slug}
      href={primary.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} — ${live ? "Live demo" : primary.label}`}
      className="group/card raised-card flex h-full flex-col rounded-xl bg-card p-1.5 no-underline transition-shadow duration-150 ease-out"
    >
      <div className="relative aspect-video overflow-hidden rounded-[calc(var(--radius-xl)-0.375rem)] bg-muted after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:outline-1 after:-outline-offset-1 after:outline-black/10 dark:after:outline-white/10">
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.imageAlt ?? ""}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top transition-transform duration-300 ease-out group-hover/card:scale-[1.02]"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-1.5 pt-2.5 pb-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-base font-semibold leading-tight text-balance text-primary">
            {project.name}
          </h3>
        </div>
        <p className="line-clamp-2 text-xs text-pretty text-secondary sm:text-sm">
          {project.tagline}
        </p>
        <div className="mt-auto flex items-center justify-end gap-3 pt-1.5">
          <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground opacity-0 transition-[opacity,translate] duration-150 ease-out group-hover/card:translate-x-0.5 group-hover/card:opacity-100" />
        </div>
      </div>
    </a>
  );
}
