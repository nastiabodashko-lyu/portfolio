import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyBody from "@/components/CaseStudyBody";
import ProjectVisual from "@/components/ProjectVisual";
import { getAdjacent, getProject, projects } from "@/content/projects";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };

  return {
    title: project.title,
    description: project.tagline,
    openGraph: { title: project.title, description: project.tagline },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacent(project.slug);

  return (
    <article>
      {/* Hero */}
      <header className="shell pt-12 pb-16 md:pt-20 md:pb-20">
        <Link
          href="/#work"
          className="reveal group inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--fg)]"
          style={{ color: "var(--fg-muted)" }}
        >
          <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          All work
        </Link>

        <div className="mt-10 flex flex-col gap-8 md:mt-14">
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
            className="reveal display text-[clamp(2.5rem,7.5vw,5.5rem)]"
            style={{ "--reveal-delay": "70ms" } as React.CSSProperties}
          >
            {project.title}
          </h1>

          <p
            className="reveal font-display max-w-3xl text-2xl leading-snug italic md:text-[2.125rem]"
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            {project.tagline}
          </p>
        </div>
      </header>

      {/* Cover */}
      <div className="shell">
        <div className="reveal">
          <ProjectVisual
            accent={project.accent}
            shot={project.cover}
            shape="wide"
            crop="wide"
            priority
          />
        </div>
      </div>

      {/* Meta + intro */}
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-10 md:py-24">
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

      {/* Body */}
      <div className="shell pb-24 md:pb-32">
        <CaseStudyBody sections={project.sections} accent={project.accent} />
      </div>

      {/* Prev / next */}
      {prev && next && (
        <nav
          className="border-t"
          style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-sunken)" }}
        >
          <div className="shell grid gap-px py-0 sm:grid-cols-2">
            <NextLinkCard project={prev} direction="prev" />
            <NextLinkCard project={next} direction="next" />
          </div>
        </nav>
      )}
    </article>
  );
}

function NextLinkCard({
  project,
  direction,
}: {
  project: { slug: string; title: string; tagline: string };
  direction: "prev" | "next";
}) {
  return (
    <Link
      href={`/work/${project.slug}/`}
      className={`group flex flex-col gap-2 py-10 transition-colors hover:bg-[var(--bg-elevated)] md:py-14 ${
        direction === "next" ? "sm:items-end sm:text-right" : ""
      }`}
    >
      <span className="eyebrow">{direction === "prev" ? "Previous" : "Next"}</span>
      <span className="display flex items-center gap-2 text-2xl md:text-4xl">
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
