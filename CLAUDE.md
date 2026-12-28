# Kreeda website

Marketing website for Kreeda (www.kreeda.live), a cricket-first sports platform.
Tagline: **Cricket lives here**. Three connected products: **Play**, **Enterprise**,
**Intelligence & Media**. ICL T10 is the flagship league.

## Commands

```bash
npm run dev        # local development on http://localhost:3000
npm run build      # static export into out/ (runs scripts/fix-prefetch.cjs after)
npm run typecheck  # TypeScript, no emit
npm start          # serve the built out/ folder
```

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 ·
Motion (only for scroll-linked effects) · lucide-react · Space Grotesk (self-hosted).

## Folder structure

```
src/
  app/              Routes only. A page file sets metadata and renders one feature view.
  features/<name>/  Sections belonging to one page (home, play, enterprise,
                    intelligence, icl, pricing, contact).
  components/ui/    Reusable building blocks: Button, Heading, PageHero, ModuleGrid, CardHand, Marquee, Icon.
  components/layout/ Header, Footer, Logo.
  components/art/   Coded data graphics (Art) and their card surface (DataCard).
  components/league/ Team crest and season calendar.
  content/          All copy, lists, links and figures, as plain typed data.
  lib/              Small helpers.
public/images/      brand/, players/ (3:4), wide/ (3:2)
assets/ai-originals/ Full-size source images. Never served.
scripts/            optimize-images.cjs, build-assets.cjs (logos), fix-prefetch.cjs (postbuild).
docs/               Design plan.
```

## Design rules

1. **No subtext.** A section is a headline, a visual and short labels. Do not add
   subtitles, intro paragraphs or card descriptions. If something needs explaining,
   draw it.
2. **Reference:** https://kreeda.tech (structure and motion), recoloured to navy and orange.
3. **Colours** come from the tokens in `src/app/globals.css`. Never hardcode a new
   brand colour in a component. (The SVG art keeps its own constants in `art.tsx`.)

   | Token | Value | Use |
   |---|---|---|
   | `ink` / `navy` | `#050f2e` / `#061b50` | Dark sections, headlines |
   | `blue` / `azure` | `#0c347d` / `#2f6fe4` | Secondary, data, focus ring |
   | `orange` | `#ff6a13` | Accent, actions (logo gradient: `amber` to `flame`) |
   | `mist` / `line` / `slate` | `#f3f5fa` / `#dde3f0` / `#54607d` | Light surfaces, borders, muted text |

4. **Font:** Space Grotesk only. Headlines use `.display` with `title-xl` or `title-lg`.
5. **Headlines** are two-tone through `<Heading lead accent />`, sentence case.
6. **Surfaces:** `.aurora` (pale light background), `.night` (navy), `.grain`,
   `.glass`, `.glass-dark`. The primary button is `.btn-crease`.
7. **Look:** light, translucent, low-opacity tints. Avoid heavy dark photo overlays
   on light sections.
8. **Gentle spacing.** Modules use `.section-y` and take their natural height. Never give a
   section `min-h-svh` to fill the screen; keep its content compact so it still fits one.
   The home hero, the pinned phone showcase and the contact page are the only full-screen views.

## Imagery rules

- **UI is coded, never a picture.** Scores, charts, tables, app screens, calendars and crests
  are HTML/SVG. Do not replace them with generated images of UI.
- Images are for photography only. No glossy poster-style or obviously AI-rendered artwork.
  The current player photos are AI-generated stand-ins for real match photography.
- Add a photo: put the original in `assets/ai-originals/`, add it to `scripts/optimize-images.cjs`
  and `src/content/images.ts`, then run the script.
- Images have copy deterrents in `globals.css` (`pointer-events: none`), so put click
  handlers and hover states on a parent.

## Code rules

- Server Components by default. Add `"use client"` only for state or browser APIs.
- Copy goes in `src/content`, not in JSX (short one-off headlines may stay in the view).
- Reuse `components/ui` before writing new markup. A component used by two features
  moves to `components/`, or is imported from the feature that owns it.
- Files are `kebab-case.tsx`, components are named exports (route files default-export).
- Images are plain `<img>` because the export is unoptimised. Pre-size them as WebP
  and add `loading="lazy"` below the fold.
- Motion: prefer CSS. Animate only `transform` and `opacity`, and respect
  `prefers-reduced-motion`.
- Check 390px and 1440px widths before calling UI work done.

## Honesty rules for content

- Do not invent user numbers, awards, testimonials, partners or app store links.
- Graphics with figures are sample data; say so where they could be read as real.
- Investor figures from the pitch deck (revenue, project cost) stay off the public site.
- Label unreleased features (for example, Kreeda OTT: "Coming soon").

## Before launch

- Set the real inbox in `src/content/site.ts` (`contactEmail` is a placeholder).
- The contact form opens the visitor's email app. Replace with an API when a backend exists.
- Replace the AI-generated player photos and the placeholder team crests with real ones.
- No login, payments or legal pages exist yet.
