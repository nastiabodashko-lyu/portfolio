import Link from "next/link";
import Marquee from "@/components/Marquee";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import WorkModal from "@/components/WorkModal";
import { projects } from "@/content/projects";
import { about, experience, site, testimonials } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={site.disciplines} />
      <Work />
      <About />
      <Testimonials />
      <Experience />
      <WorkModal />
    </>
  );
}

function Hero() {
  return (
    <section className="hero shell pt-16 pb-20 md:pt-28 md:pb-28">
      <div className="flex flex-col gap-10">
        <div className="reveal flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </span>
          <span className="eyebrow">
            {site.role} · {site.location}
          </span>
        </div>

        <h1
          className="reveal display text-[clamp(2.75rem,8.5vw,7rem)]"
          style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
        >
          Designing{" "}
          <span className="font-display italic font-normal tracking-normal">clarity</span>
          <br />
          into complex products.
        </h1>

        <div
          className="reveal grid gap-8 md:grid-cols-12"
          style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
        >
          <p className="prose-body max-w-xl md:col-span-7">
            Placeholder intro. I’m {site.name}, a product designer working on B2B SaaS
            platforms — survey tooling, analytics, integrations, conversational automation,
            and AI-assisted workflows. I turn sprawling feature sets into structured,
            scalable product experiences.
          </p>

          <div className="flex flex-wrap items-start gap-3 md:col-span-5 md:justify-end">
            <Link
              href="#work"
              className="rounded-full px-5 py-3 text-sm font-medium transition-opacity hover:opacity-85"
              style={{ backgroundColor: "var(--fg)", color: "var(--bg)" }}
            >
              View selected work
            </Link>
            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${site.resumeHref}`}
              className="rounded-full border px-5 py-3 text-sm font-medium transition-colors hover:bg-[var(--bg-sunken)]"
              style={{ borderColor: "var(--line-strong)" }}
            >
              Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeading
        index="01"
        title="Selected work"
        description="Four case studies from platform products — growing SaaS tools, AI-driven apps, and products designed from zero."
      />

      <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-2 md:gap-x-10 md:gap-y-24">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeading index="02" title="About" />

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-14">
        <div className="reveal md:col-span-5">
          <div
            className="relative aspect-4/5 overflow-hidden rounded-xl border"
            style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-sunken)" }}
          >
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 60% at 50% 20%, color-mix(in srgb, var(--fg) 8%, transparent) 0%, transparent 70%)",
              }}
            />
            <div className="absolute inset-0 grid place-items-center">
              <span className="eyebrow">Portrait placeholder</span>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="eyebrow">{fact.label}</dt>
                <dd className="text-sm" style={{ color: "var(--fg)" }}>
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal flex flex-col gap-6 md:col-span-7">
          <p className="display text-2xl leading-tight md:text-[2rem]">{about.lead}</p>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="prose-body max-w-[62ch]">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeading
        index="03"
        title="Kind words"
        description="Placeholder quotes — replace with real feedback from teammates and clients."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-xl border md:mt-20 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure
            key={t.name + i}
            className="reveal m-0 flex flex-col gap-6 p-7 md:p-8"
            style={{
              backgroundColor: "var(--bg-elevated)",
              boxShadow: "0 0 0 0.5px var(--line)",
              "--reveal-delay": `${i * 90}ms`,
            } as React.CSSProperties}
          >
            <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
            <blockquote className="text-[15px] leading-relaxed md:text-base">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-auto flex flex-col gap-0.5 text-sm">
              <span className="font-medium">{t.name}</span>
              <span style={{ color: "var(--fg-subtle)" }}>{t.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeading index="04" title="Experience" />

      <ol className="mt-14 flex flex-col md:mt-20">
        {experience.map((role, i) => (
          <li
            key={role.company + i}
            className="reveal grid gap-3 border-t py-8 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <span className="eyebrow md:col-span-3 md:pt-1.5">{role.period}</span>
            <div className="md:col-span-4">
              <h3 className="text-xl font-medium tracking-tight md:text-2xl">{role.role}</h3>
              <p className="mt-1 text-sm" style={{ color: "var(--fg-subtle)" }}>
                {role.company}
              </p>
            </div>
            <p className="text-sm leading-relaxed md:col-span-5" style={{ color: "var(--fg-muted)" }}>
              {role.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
