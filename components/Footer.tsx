import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t" style={{ borderColor: "var(--line)" }}>
      <div className="shell flex flex-col gap-16 py-20 md:py-28">
        <div className="reveal flex flex-col gap-8">
          <span className="eyebrow">Contact</span>
          <h2 className="display max-w-3xl text-4xl sm:text-6xl md:text-7xl">
            Let’s build something
            <br />
            worth using.
          </h2>
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex w-fit items-center gap-3 text-lg tracking-tight transition-opacity hover:opacity-70 md:text-2xl"
          >
            <span className="border-b pb-1" style={{ borderColor: "var(--line-strong)" }}>
              {site.email}
            </span>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        <div
          className="flex flex-col gap-6 border-t pt-8 text-sm sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--line)", color: "var(--fg-muted)" }}
        >
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-[var(--fg)]"
              >
                {s.label}
              </a>
            ))}
            <a href="#top" className="transition-colors hover:text-[var(--fg)]">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
