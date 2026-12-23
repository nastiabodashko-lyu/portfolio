import Link from "next/link";
import ProjectVisual from "./ProjectVisual";
import type { Project } from "@/content/projects";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Link
      href={`/work/${project.slug}/`}
      className="reveal group block"
      style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
    >
      <article className="flex flex-col gap-5">
        <div className="relative overflow-hidden rounded-xl">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <ProjectVisual
              accent={project.accent}
              shot={project.cover}
              shape="card"
              crop="card"
              priority={index < 2}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
            <span
              className="h-px flex-1 transition-colors duration-300"
              style={{ backgroundColor: "var(--line)" }}
            />
            <span className="eyebrow">{project.year}</span>
          </div>

          <h3 className="display flex items-center gap-2 text-2xl md:text-3xl">
            {project.title}
            <span
              aria-hidden
              className="translate-y-px text-base opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
            >
              ↗
            </span>
          </h3>

          <p className="text-[15px] leading-snug" style={{ color: "var(--fg)" }}>
            {project.tagline}
          </p>

          <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
            {project.summary}
          </p>

          <div className="mt-1 flex flex-wrap gap-2">
            {project.category.split(" · ").map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-2.5 py-1 text-[11px] tracking-wide"
                style={{ borderColor: "var(--line)", color: "var(--fg-subtle)" }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
