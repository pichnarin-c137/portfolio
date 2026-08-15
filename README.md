# Narin Pich — Portfolio

A single-page portfolio built on the **Mono-Editorial** design system, using
Vue 3, Vite, and Tailwind CSS.

## Running it

```bash
npm install
npm run dev      # dev server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Editing the content

Everything you'd want to change is in **`src/data/portfolio.js`**. No component
needs to be opened to update copy, add a project, or reorder experience.

| What you want to change | Where |
| --- | --- |
| Headline, standfirst, name | `profile` |
| Nav links and the Contact button | `nav` |
| About paragraphs | `about.paragraphs` |
| Jobs, bullets, education | `experience` |
| Projects and their tech stacks | `projects.items` |
| Skill groups | `skills.groups` |
| Email, phone, GitHub, location | `contact.channels` |
| Footer links | `footer.links` |

Two fields are deliberately left blank, because nothing in the résumé backs them
and inventing them would put an unsupported claim on the page:

- **`skills.groups[].items[].level`** — the original mockup printed "Expert" /
  "Advanced" tags beside each skill. Fill one in and the burgundy tag appears on
  that row automatically.
- **`projects.items[].year`** — until you set one, the panel shows the project's
  index number (01, 02, 03) instead.

To add a résumé download, drop the PDF into a `public/` folder and uncomment the
Résumé entry in `footer.links`.

## Design system

`DESIGN.md` is the source of truth. Its frontmatter tokens are transcribed into
`tailwind.config.js` — colors, the 8px spacing unit, the 1200px container, the
120px section gap, and the EB Garamond / Hanken Grotesk type scale. Change
`DESIGN.md` first, then mirror it into the config.

The rules that matter when adding anything new:

- **No rounded corners.** `borderRadius` is forced to `0rem`, `full` included.
- **No shadows.** Depth comes from tonal surfaces and hairline rules only.
- **Burgundy is an accent, not a color.** `secondary` (`#af2b3e`) is for overlines,
  hover states, and the pull-quote bar — nothing large.
- **Hairlines separate things.** `border-outline-variant` at 1px, never heavier.
- **Left-aligned.** The strong vertical axis is the point of the layout.

### Reference files

`code.html` and `screen.png` are the original Stitch mockup and its render. They
are kept for visual comparison and are not part of the build — Tailwind only
scans `index.html` and `src/`.

Two intentional departures from that mockup:

1. Its `dark:` classes were dropped. `DESIGN.md` defines only a light palette and
   every `dark:` value resolved to its light counterpart, so they did nothing.
   `darkMode: "class"` remains in the config if a dark palette is ever added.
2. Its hero was pinned to 72px at every width and overflowed on phones. The hero
   now steps down to the `headline-lg-mobile` (32px) token below `md`.

## Deploying

`npm run build` emits a fully static `dist/`. It needs no server, so it hosts on
GitHub Pages, Netlify, Cloudflare Pages, or any static host. `vite.config.js` sets
`base: './'` so the build also works when served from a subpath such as
`username.github.io/portfolio/`.
