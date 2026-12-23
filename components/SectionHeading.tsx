export default function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="reveal flex flex-col gap-5 border-t pt-6 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="flex items-baseline gap-4">
        <span className="eyebrow">{index}</span>
        <h2 className="display text-3xl md:text-5xl">{title}</h2>
      </div>
      {description && (
        <p className="max-w-sm text-sm leading-relaxed md:text-right" style={{ color: "var(--fg-muted)" }}>
          {description}
        </p>
      )}
    </div>
  );
}
