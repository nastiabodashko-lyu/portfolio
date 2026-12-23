# Portfolio — Product Designer

A statically generated (SSG) portfolio site built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

`next build` emits a fully static `out/` directory — no Node server required. Deploy it to Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host.

## Commands

```bash
npm install     # install dependencies
npm run dev     # local dev server at http://localhost:3000
npm run build   # static export into ./out
npm start       # serve the built ./out locally
```

## Structure

```
app/
  layout.tsx            Root layout: fonts, metadata, nav, footer, theme script
  page.tsx              Home — hero, marquee, work, about, testimonials, experience
  work/[slug]/page.tsx  Case study template (generateStaticParams → one page per project)
  not-found.tsx         404
  globals.css           Design tokens, light/dark themes, base + component layers
components/
  Nav.tsx               Sticky nav, mobile sheet, theme toggle
  Footer.tsx            Contact CTA + socials
  Marquee.tsx           Scrolling discipline strip
  SectionHeading.tsx    Numbered section header (01, 02, …)
  ProjectCard.tsx       Work-grid card
  ProjectVisual.tsx     Placeholder app wireframe — swap for real screenshots
  CaseStudyBody.tsx     Renders case-study content blocks
  ScrollReveal.tsx      One IntersectionObserver for every `.reveal` element
  ThemeToggle.tsx       Light/dark toggle (persisted in localStorage)
content/
  site.ts               Name, role, contact, about, experience, testimonials
  projects.ts           All four case studies (typed content blocks)
```

## Editing content

Everything user-facing lives in `content/`. No component edits needed for copy changes.

### `content/site.ts`

- `site` — name, role, location, email, social links, résumé path, marquee disciplines
- `about` — lead sentence, body paragraphs, quick facts *(placeholder copy)*
- `experience` — role timeline *(placeholder copy)*
- `testimonials` — quotes *(placeholder copy)*

### `content/projects.ts`

Each project is a typed `Project`. Case-study bodies are built from `Block`s:

| Block     | Renders as                                              |
| --------- | ------------------------------------------------------- |
| `text`    | Paragraphs                                               |
| `bullets` | Accent-dotted list                                       |
| `items`   | Two-column card grid (e.g. “What I worked on”)           |
| `steps`   | Numbered approach list (01, 02, …)                       |
| `visual`  | Placeholder visual with a caption                        |

Adding a project to the `projects` array automatically creates `/work/<slug>/`, adds it to the home grid, and wires it into the prev/next navigation.

## Project imagery

Screens live in `public/work/<slug>/` and were exported from the **Kapsys** Figma
file (`saNwvJaHDycTEbHQZcOtYO`) at 1440px wide.

A `Shot` (`src`, `alt`, `width`, `height`) attaches an image to content:

- `Project.cover` — the work-grid card and the case-study hero
- a `visual` block's `shot` — an in-body figure

`ProjectVisual` renders the image when a `Shot` is present and falls back to the
abstract wireframe placeholder when it isn't. Cards crop to 16:10 and case-study
heroes to 16:9 (`object-top`, so screenshots crop from the bottom only); in-body
figures keep their natural aspect ratio.

**RevVue still uses the placeholder.** Its Figma page contains Inbox screens only
— no Integrations frames, which is what that case study is about. Three Inbox
exports sit unused in `public/work/revvue/` if you want them.

## Remaining placeholders

1. **Copy.** Replace anything marked *Placeholder* in `content/site.ts`.
2. **Portrait.** The About section has a portrait placeholder in `app/page.tsx`.
3. **Résumé.** Add `public/resume.pdf` or point `site.resumeHref` elsewhere.
4. **Metadata.** Set the real domain in `metadataBase` in `app/layout.tsx`.

## Design notes

- **Theme** — tokens (`--bg`, `--fg`, `--line`, …) are defined in `app/globals.css` for light and dark. An inline script in `<head>` applies the stored theme before paint, so there is no flash.
- **Accents** — each project carries an `accent` hex used for its visuals, bullets, and step numbers.
- **Motion** — `.reveal` fades elements in on scroll; `prefers-reduced-motion` disables it, and a `no-js` fallback keeps everything visible without JavaScript.
- **Type** — Inter for UI, Instrument Serif for display italics.
