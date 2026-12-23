import Image from "next/image";
import type { Shot } from "@/content/projects";

type Shape = "wide" | "split" | "tall" | "card";

const ratios: Record<Shape, string> = {
  wide: "16 / 9",
  split: "4 / 3",
  tall: "3 / 4",
  card: "16 / 10",
};

/**
 * Frames a product screenshot, or — when no `shot` is supplied — an abstract
 * app wireframe tinted with the project accent.
 */
export default function ProjectVisual({
  accent,
  shot,
  shape = "wide",
  label,
  priority,
  crop,
  className = "",
}: {
  accent: string;
  shot?: Shot;
  shape?: Shape;
  label?: string;
  priority?: boolean;
  /** Crop a tall screenshot to this aspect ratio instead of showing it whole. */
  crop?: Shape;
  className?: string;
}) {
  return (
    <figure className={`m-0 ${className}`}>
      <div
        className="relative w-full overflow-hidden rounded-xl border"
        style={{
          aspectRatio: shot && !crop ? `${shot.width} / ${shot.height}` : ratios[crop ?? shape],
          borderColor: "var(--line)",
          backgroundColor: "var(--bg-elevated)",
        }}
      >
        {shot ? (
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1200px"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <Wireframe accent={accent} />
        )}
      </div>

      {label && (
        <figcaption className="mt-3 text-xs" style={{ color: "var(--fg-subtle)" }}>
          {label}
        </figcaption>
      )}
    </figure>
  );
}

function Wireframe({ accent }: { accent: string }) {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 90% at 85% 0%, ${accent}26 0%, transparent 58%), radial-gradient(90% 70% at 0% 100%, ${accent}14 0%, transparent 60%)`,
        }}
      />

      <div aria-hidden className="absolute inset-0 flex p-3 md:p-5">
        <div
          className="hidden w-[22%] shrink-0 flex-col gap-2 rounded-lg border p-3 sm:flex"
          style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-sunken)" }}
        >
          <Bar w="70%" accent={accent} strong />
          <Bar w="90%" />
          <Bar w="60%" />
          <Bar w="80%" />
          <div className="flex-1" />
          <Bar w="50%" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:pl-3">
          <div className="flex items-center gap-2">
            <Bar w="34%" accent={accent} strong />
            <div className="flex-1" />
            <div className="h-5 w-14 rounded-full" style={{ backgroundColor: `${accent}2e` }} />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            <Panel accent={accent} lines={3} />
            <Panel accent={accent} lines={2} chart />
            <Panel accent={accent} lines={4} />
          </div>
          <div
            className="h-[26%] rounded-lg border"
            style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-sunken)" }}
          />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex justify-center p-3">
        <span
          className="rounded-full border px-3 py-1 text-[10px] tracking-[0.14em] uppercase backdrop-blur-sm"
          style={{
            borderColor: "var(--line)",
            color: "var(--fg-subtle)",
            backgroundColor: "color-mix(in srgb, var(--bg) 70%, transparent)",
          }}
        >
          Image placeholder
        </span>
      </div>
    </>
  );
}

function Bar({ w, accent, strong }: { w: string; accent?: string; strong?: boolean }) {
  return (
    <div
      className="h-2 rounded-full"
      style={{
        width: w,
        backgroundColor: strong && accent ? `${accent}66` : "var(--line-strong)",
      }}
    />
  );
}

function Panel({ accent, lines, chart }: { accent: string; lines: number; chart?: boolean }) {
  return (
    <div
      className="flex flex-col gap-1.5 rounded-lg border p-2.5"
      style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-sunken)" }}
    >
      {Array.from({ length: lines }).map((_, i) => (
        <Bar key={i} w={`${90 - i * 14}%`} />
      ))}
      {chart && (
        <div className="mt-auto flex h-8 items-end gap-1">
          {[40, 70, 50, 95, 65].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ height: `${h}%`, backgroundColor: `${accent}59` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
