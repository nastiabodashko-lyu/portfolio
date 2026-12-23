import Link from "next/link";
import CaseStudyBody from "./CaseStudyBody";
import ProjectVisual from "./ProjectVisual";
import { getAdjacent, type Project } from "@/content/projects";

/**
 * The case study itself, rendered identically whether it is the whole page
 * (/work/<slug>/) or the contents of the work modal. WorkModal intercepts the
 * `/work/` links below, so prev/next stay real anchors in both variants —
 * they keep working without JavaScript and support cmd-click.
 */
export default function CaseStudy({
  project,
  variant = "page",
}: {
  project: Project;
  variant?: "page" | "modal";
}) {
  const { prev, next } = getAdjacent(project.slug);
  const inModal = variant === "modal";

  return (
    <article>
      <header className={`hero shell ${inModal ? "pt-8 pb-12 md:pt-10 md:pb-14" : "pt-12 pb-16 md:pt-20 md:pb-20"}`}>
        {!inModal && (
          <Link
            href="/#work"
            data-no-modal
            className="reveal group inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--fg)]"
            style={{ color: "var(--fg-muted)" }}
          >
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            All work
          </Link>
        )}

        <div className={`flex flex-col gap-8 ${inModal ? "" : "mt-10 md:mt-14"}`}>
          <div className="reveal flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] tracking-[0.14em] uppercase"
              style={{ borderColor: "var(--line)", color: "var(--fg-muted)" }}
            >
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              {project.category}
            </span>
            <span className="eyebrow">{project.year}</span>
          </div>

          <h1
            className={`reveal display ${
              inModal
                ? "text-[clamp(2.25rem,5.5vw,4rem)]"
                : "text-[clamp(2.5rem,7.5vw,5.5rem)]"
            }`}
            style={{ "--reveal-delay": "70ms" } as React.CSSProperties}
          >
            {project.title}
          </h1>

          <p
            className={`reveal font-display max-w-3xl leading-snug italic ${
              inModal ? "text-xl md:text-[1.75rem]" : "text-2xl md:text-[2.125rem]"
            }`}
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            {project.tagline}
          </p>
        </div>
      </header>

      <div className="shell">
        <div className="reveal">
          <ProjectVisual
            accent={project.accent}
            shot={project.cover}
            shape="wide"
            crop="wide"
            priority={!inModal}
          />
        </div>
      </div>

      <div
        className={`shell grid gap-12 md:grid-cols-12 md:gap-10 ${
          inModal ? "py-12 md:py-16" : "py-16 md:py-24"
        }`}
      >
        <dl className="reveal flex flex-col gap-6 md:col-span-4">
          {project.meta.map((m) => (
            <div key={m.label} className="flex flex-col gap-1.5 border-t pt-4">
              <dt className="eyebrow">{m.label}</dt>
              <dd className="text-[15px]">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="reveal flex flex-col gap-5 md:col-span-8">
          {project.intro.map((p, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "max-w-[58ch] text-xl leading-snug tracking-tight md:text-2xl"
                  : "prose-body max-w-[62ch]"
              }
            >
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className={`shell ${inModal ? "pb-16" : "pb-24 md:pb-32"}`}>
        <CaseStudyBody sections={project.sections} accent={project.accent} />
      </div>

      {prev && next && (
        <nav
          className="border-t"
          style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-sunken)" }}
        >
          <div className="shell grid gap-px sm:grid-cols-2">
            <AdjacentLink project={prev} direction="prev" compact={inModal} />
            <AdjacentLink project={next} direction="next" compact={inModal} />
          </div>
        </nav>
      )}
    </article>
  );
}

function AdjacentLink({
  project,
  direction,
  compact,
}: {
  project: { slug: string; title: string; tagline: string };
  direction: "prev" | "next";
  compact?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}/`}
      className={`group flex flex-col gap-2 transition-colors hover:bg-[var(--bg-elevated)] ${
        compact ? "py-8" : "py-10 md:py-14"
      } ${direction === "next" ? "sm:items-end sm:text-right" : ""}`}
    >
      <span className="eyebrow">{direction === "prev" ? "Previous" : "Next"}</span>
      <span className={`display flex items-center gap-2 ${compact ? "text-xl md:text-2xl" : "text-2xl md:text-4xl"}`}>
        {direction === "prev" && (
          <span aria-hidden className="text-base transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
        )}
        {project.title}
        {direction === "next" && (
          <span aria-hidden className="text-base transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        )}
      </span>
      <span className="max-w-xs text-sm" style={{ color: "var(--fg-muted)" }}>
        {project.tagline}
      </span>
    </Link>
  );
}
