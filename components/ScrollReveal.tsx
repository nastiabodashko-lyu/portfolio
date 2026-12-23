"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades in every `.reveal` element once it scrolls into view, so server
 * components only need the class.
 *
 * This lives in the root layout, which survives client-side navigation — hence
 * the `pathname` dependency and the MutationObserver: without them, elements
 * rendered by a later page would never be observed and would stay at
 * `opacity: 0`, leaving the page blank.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.remove("no-js");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const unsupported = !("IntersectionObserver" in window);

    if (reduced || unsupported) {
      const showAll = () =>
        document
          .querySelectorAll<HTMLElement>(".reveal:not(.is-in)")
          .forEach((n) => n.classList.add("is-in"));
      showAll();
      const mutations = new MutationObserver(showAll);
      mutations.observe(document.body, { childList: true, subtree: true });
      return () => mutations.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    // Re-observing an element already being observed is a no-op, so this is
    // safe to call as often as the DOM changes.
    const observeAll = () =>
      document
        .querySelectorAll<HTMLElement>(".reveal:not(.is-in)")
        .forEach((n) => observer.observe(n));

    observeAll();

    // Catch anything React renders after this effect runs.
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(observeAll);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
