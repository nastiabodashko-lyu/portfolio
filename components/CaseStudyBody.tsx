import ProjectVisual from "./ProjectVisual";
import type { Block, Section } from "@/content/projects";

export default function CaseStudyBody({
  sections,
  accent,
}: {
  sections: Section[];
  accent: string;
}) {
  return (
    <div className="flex flex-col gap-20 md:gap-28">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-28">
          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <div className="reveal flex items-baseline gap-4 border-t pt-5 md:sticky md:top-28">
                <span className="eyebrow">{section.label}</span>
                <h2 className="display text-2xl md:text-3xl">{section.heading}</h2>
              </div>
            </div>

            <div className="flex flex-col gap-10 md:col-span-8 md:pt-5">
              {section.blocks.map((block, i) => (
                <BlockView key={i} block={block} accent={accent} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

function BlockView({ block, accent }: { block: Block; accent: string }) {
  switch (block.type) {
    case "text":
      return (
        <div className="reveal flex flex-col gap-5">
          {block.body.map((p, i) => (
            <p key={i} className="prose-body max-w-[62ch]">
              {p}
            </p>
          ))}
        </div>
      );

    case "bullets":
      return (
        <ul className="reveal flex flex-col gap-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden
                className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: accent }}
              />
              <span className="prose-body">{item}</span>
            </li>
          ))}
        </ul>
      );

    case "items":
      return (
        <dl className="reveal grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2">
          {block.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 p-5 md:p-6"
              style={{
                backgroundColor: "var(--bg-elevated)",
                boxShadow: "0 0 0 0.5px var(--line)",
              }}
            >
              <dt className="text-[15px] font-medium tracking-tight">{item.title}</dt>
              <dd className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {item.body}
              </dd>
            </div>
          ))}
        </dl>
      );

    case "steps":
      return (
        <ol className="reveal flex flex-col">
          {block.items.map((item, i) => (
            <li
              key={item.title}
              className="grid gap-3 border-t py-6 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr] sm:gap-6"
            >
              <span className="eyebrow pt-1" style={{ color: accent }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed md:text-[15px]" style={{ color: "var(--fg-muted)" }}>
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "visual":
      return (
        <div className="reveal">
          <ProjectVisual
            accent={accent}
            shot={block.shot}
            shape={block.shape ?? "wide"}
            label={block.caption}
          />
        </div>
      );
  }
}
