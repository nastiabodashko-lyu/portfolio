"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import CaseStudy from "./CaseStudy";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

const EXIT_MS = 260;
const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

const pathFor = (slug: string) => `/work/${slug}/`;

function slugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);
  if (!match) return null;
  return getProject(match[1]) ? match[1] : null;
}

/**
 * Presents case studies in an overlay sheet instead of a page navigation.
 *
 * Project links stay real anchors in the markup — this intercepts plain
 * left-clicks on them and swaps in the modal, pushing the same URL so the
 * address bar, reload, sharing and the back button all behave as if the page
 * had been visited. Without JavaScript, or on a cmd/middle click, the links
 * navigate to the statically exported page as usual.
 */
export default function WorkModal() {
  const [slug, setSlug] = useState<string | null>(null);
  const [exiting, setExiting] = useState(false);

  // Mirrors `slug` so the callbacks below can read it without re-binding
  // listeners, and without reading state inside a setState updater.
  const slugRef = useRef<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const pushedRef = useRef(false);
  const titleRef = useRef<string>("");
  const exitTimer = useRef<number>(0);

  const project = slug ? getProject(slug) : undefined;
  const open = Boolean(project);

  /* ---------- open / close ---------- */

  const open_ = useCallback((next: string, { push = true } = {}) => {
    window.clearTimeout(exitTimer.current);

    if (push) {
      if (slugRef.current) {
        // Switching projects inside the sheet: replace, so Back still closes.
        window.history.replaceState({ workModal: next }, "", pathFor(next));
      } else {
        window.history.pushState({ workModal: next }, "", pathFor(next));
        pushedRef.current = true;
      }
    }

    slugRef.current = next;
    setExiting(false);
    setSlug(next);
  }, []);

  const finishClose = useCallback(() => {
    slugRef.current = null;
    setSlug(null);
    setExiting(false);
  }, []);

  const close = useCallback(
    ({ popHistory = true } = {}) => {
      setExiting(true);
      window.clearTimeout(exitTimer.current);
      exitTimer.current = window.setTimeout(finishClose, EXIT_MS);

      if (popHistory) {
        if (pushedRef.current) {
          pushedRef.current = false;
          window.history.back();
        } else {
          window.history.replaceState(null, "", "/");
        }
      }
    },
    [finishClose],
  );

  /* ---------- intercept project links ---------- */

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.dataset.noModal !== undefined || anchor.target === "_blank") return;

      const next = slugFromPath(new URL(anchor.href, location.href).pathname);
      if (!next) return;

      // Capture phase, so this runs before next/link's own handler; stopping
      // propagation keeps the router from navigating away underneath us.
      event.preventDefault();
      event.stopPropagation();
      if (!slugRef.current) openerRef.current = anchor;
      open_(next);
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [open_]);

  /* ---------- back / forward ---------- */

  useEffect(() => {
    function onPopState() {
      const next = slugFromPath(location.pathname);
      if (next) {
        pushedRef.current = false;
        open_(next, { push: false });
      } else if (slugRef.current) {
        pushedRef.current = false;
        close({ popHistory: false });
      }
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [close, open_]);

  /* ---------- page scroll lock, title, focus ---------- */

  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    const prev = { overflow: body.style.overflow, padding: body.style.paddingRight };
    const scrollY = window.scrollY;
    body.style.overflow = "hidden";
    if (gutter > 0) body.style.paddingRight = `${gutter}px`;

    if (!titleRef.current) titleRef.current = document.title;
    document.title = `${project!.title} — ${site.name}`;

    return () => {
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.padding;
      if (titleRef.current) {
        document.title = titleRef.current;
        titleRef.current = "";
      }
      // Closing often coincides with the router's own scroll restoration, so
      // put the grid back where it was on the frame after it.
      requestAnimationFrame(() => window.scrollTo({ top: scrollY, behavior: "instant" }));
    };
  }, [open, project]);

  useEffect(() => {
    if (!open) {
      openerRef.current?.focus?.();
      openerRef.current = null;
      return;
    }
    panelRef.current?.focus();
  }, [open]);

  // New project in an already-open sheet starts at the top.
  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [slug]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [close, open]);

  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  if (!project) return null;

  const index = projects.findIndex((p) => p.slug === project.slug);

  return createPortal(
    <div
      className={`work-modal ${exiting ? "is-exiting" : ""}`}
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="work-modal__scrim" aria-hidden />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} — case study`}
        tabIndex={-1}
        className="work-modal__panel"
      >
        <div className="work-modal__bar">
          <span className="eyebrow">
            Work — {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => close()} className="work-modal__close">
            Close
            <span aria-hidden className="text-base leading-none">
              ×
            </span>
          </button>
        </div>

        <div ref={scrollerRef} className="work-modal__scroller">
          <CaseStudy project={project} variant="modal" />
        </div>
      </div>
    </div>,
    document.body,
  );
}
