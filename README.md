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
  Frame.tsx             The fixed viewport window (decorative)
  WorkModal.tsx         Overlay sheet that presents case studies (client)
  CaseStudy.tsx         The case study itself — shared by the page and the modal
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

## The frame and pixel grid

The site sits inside a rounded window inset from the viewport edges, with a
fine pixel grid behind each page's hero — the treatment from
[thelonelypixel.co.uk](https://www.thelonelypixel.co.uk/).

Both are pure CSS in [app/globals.css](app/globals.css), driven by three tokens
(`--frame`, `--frame-radius`, `--pixel`) that step up at 768px and 1100px:

- **`.frame`** is one fixed, inert element doing two jobs. A very large outer
  `box-shadow` in `var(--bg)` paints over everything outside the window, which
  is what rounds the corners of the content scrolling behind it; an `inset`
  shadow draws the hairline. Nothing is clipped or re-parented, so the page
  structure is untouched.
- **`.hero::before`** is the pixel field: a 1px dot on a 4px grid, bleeding the
  full width of the window and dissolving down the hero via a mask. It sits
  behind the text (`z-index: -1`) so it never dulls the project screenshots.

The nav sticks to `var(--frame)` rather than 0, and `body` carries a matching
`padding-top`, so nothing hides under the top band. The work modal is inset by
`var(--frame) + 0.75rem` so the sheet nests inside the window.

In light mode `--pixel` is a dark dot and reads as paper texture; in dark mode
it is a faint white dot, as in the reference.

## How case studies are presented

Clicking a project on the home page opens it in a **modal sheet** over the grid
rather than navigating away — the pattern from
[thelonelypixel.co.uk](https://www.thelonelypixel.co.uk/work/video-arts/).

It is progressive enhancement, not a replacement for the routes:

- Cards and prev/next stay plain `<Link>`s to `/work/<slug>/`. `WorkModal`
  intercepts plain left-clicks in the **capture phase** (ahead of next/link's
  own handler) and opens the sheet instead.
- Opening pushes the real URL, so the address bar, reload, sharing and the back
  button behave as if the page had been visited. Switching projects inside the
  sheet *replaces* the entry, so Back always closes rather than stepping back
  through each project.
- A direct visit to `/work/<slug>/` renders the full standalone page — same
  `CaseStudy` component, `variant="page"`. That is also what cmd/middle-click
  and no-JS visitors get.

Closes on Escape, the Close button, the backdrop, or Back. While open it locks
page scroll (restoring the exact grid position on close), traps focus, and sets
`document.title`.

To go back to plain page navigation, remove `<WorkModal />` from
[app/page.tsx](app/page.tsx) — nothing else depends on it.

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

**RevVue shows Inbox screens, not Integrations.** No Integrations frames exist in
the Figma file, so the cover and the "Elsewhere in the product" figures come from
the shared inbox instead. Swap them if Integrations screens turn up.

### Redactions

Screenshots are real product captures, so personal data is removed before they
are committed — these are published files, and a deleted commit is still in the
history. Everything removed so far:

| Screens | Removed | Replaced with |
|---|---|---|
| `nick/*` | the signed-in account row (photo, name, address) | a grey silhouette and `Jordan Avery / jordan@nick.app` |
| `revvue/*` | `@gmail.com` and `@neate.no` addresses | the same local parts on `@example.com` |

Redacted text is re-rendered in Aktiv Grotesk at the size and weight measured
from the surrounding pixels, so the edits are not visible. `@revvue.ai`
addresses are left as they are — that is the product's own domain.

**Still unredacted:** the ParentPulse screenshots carry respondent names
(“Cortland Armor”, “Brianna DeBrudy”) and a school reference. Worth checking
whether that is seeded demo data before the site gets traffic.

## Remaining placeholders

1. **Copy.** Replace anything marked *Placeholder* in `content/site.ts`.
2. **Portrait.** The About section has a portrait placeholder in `app/page.tsx`.
3. **Résumé.** Add `public/resume.pdf` or point `site.resumeHref` elsewhere.
4. **Metadata.** Set the real domain in `metadataBase` in `app/layout.tsx`.

## Design notes

- **Theme** — tokens (`--bg`, `--fg`, `--line`, …) are defined in `app/globals.css` for light and dark. **Light is the default for every visitor**; dark is used only when someone picks it with the toggle, so the OS setting is deliberately ignored. An inline script in `<head>` applies the stored choice before paint, so there is no flash.
- **Accents** — each project carries an `accent` hex used for its visuals, bullets, and step numbers.
- **Motion** — `.reveal` fades elements in on scroll; `prefers-reduced-motion` disables it, and a `no-js` fallback keeps everything visible without JavaScript.
- **Type** — Inter for UI, Instrument Serif for display italics.
