"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/content/site";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky z-50 border-b transition-colors duration-300 ${
        scrolled ? "backdrop-blur-xl" : "border-transparent!"
      }`}
      style={{
        top: "var(--frame)",
        backgroundColor: scrolled ? "color-mix(in srgb, var(--bg) 82%, transparent)" : "transparent",
      }}
    >
      <nav className="shell flex h-16 items-center justify-between gap-6 md:h-20">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight"
        >
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: "var(--fg)" }}
          />
          {site.name}
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm transition-colors hover:bg-[var(--bg-sunken)]"
              style={{ color: "var(--fg-muted)" }}
            >
              {l.label}
            </Link>
          ))}
          <span className="mx-2 h-5 w-px" style={{ backgroundColor: "var(--line)" }} />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-full border"
            style={{ borderColor: "var(--line)" }}
          >
            <span className="relative block h-3 w-4">
              <span
                className="absolute left-0 block h-px w-4 transition-transform duration-300"
                style={{
                  backgroundColor: "var(--fg)",
                  top: open ? "6px" : "2px",
                  transform: open ? "rotate(45deg)" : "none",
                }}
              />
              <span
                className="absolute left-0 block h-px w-4 transition-transform duration-300"
                style={{
                  backgroundColor: "var(--fg)",
                  top: open ? "6px" : "9px",
                  transform: open ? "rotate(-45deg)" : "none",
                }}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="border-t md:hidden"
          style={{ backgroundColor: "var(--bg)", borderColor: "var(--line)" }}
        >
          <div className="shell flex flex-col py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b py-4 text-2xl font-medium tracking-tight last:border-0"
                style={{ borderColor: "var(--line)" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
