import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col justify-center gap-6 py-24">
      <span className="eyebrow">404</span>
      <h1 className="display text-5xl md:text-7xl">Page not found.</h1>
      <p className="prose-body max-w-md">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link
        href="/"
        className="w-fit rounded-full px-5 py-3 text-sm font-medium transition-opacity hover:opacity-85"
        style={{ backgroundColor: "var(--fg)", color: "var(--bg)" }}
      >
        Back home
      </Link>
    </section>
  );
}
