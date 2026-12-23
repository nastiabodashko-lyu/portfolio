export default function Marquee({ items }: { items: readonly string[] }) {
  const row = [...items, ...items];

  return (
    <div
      className="overflow-hidden border-y py-4 select-none"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="flex w-max animate-marquee gap-10 pr-10">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-10 text-xs font-medium tracking-[0.2em] uppercase"
            style={{ color: "var(--fg-muted)" }}
          >
            {item}
            <span aria-hidden style={{ color: "var(--fg-subtle)" }}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
