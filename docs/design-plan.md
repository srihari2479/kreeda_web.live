# Design plan

## Intent
A premium, fast public website for Kreeda that shows the product through visuals rather
than paragraphs. Audience: players and teams (Play), organizers and leagues (Enterprise),
coaches, broadcasters and sponsors (Intelligence & Media).

## Sources
kreeda.tech (structure, motion, typeface) · pitch deck · website PRD · product blueprint chat ·
supplied logos.

## Home page, in order
1. Arch of photo and data cards that fans out, over a navy boundary dome
2. Phone on the ground; stat cards slide in on scroll
3. Three products
4. Two opposing photo rows
5. How it works, four steps
6. Command centre and event lifecycle
7. ICL T10 band with overlapping photo
8. Closing call to action and footer

## Approaches considered
- **Next.js static export (chosen):** prerendered HTML, fast, good for search, matches the PRD stack.
- Vite single-page app: simpler, but content renders only after JavaScript.
- Astro: lightest, but departs from the React stack the rest of the platform will share.

## Out of scope for now
Login and registration, scoring app, CRM, payments, admin portal, legal pages.
