# Narin Pich — Portfolio

A single-page portfolio built on the **Yohaku (余白)** design system, using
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
| Headline, standfirst, name, seal | `profile` |
| Section index — kanji, English, order | `nav.links` |
| About paragraphs | `about.paragraphs` |
| Jobs, bullets, education | `experience` |
| Projects and their tech stacks | `projects.items` |
| Skill groups | `skills.groups` |
| Email address, status, timezone | `contact` |
| Outbound links (email, github, …) | `contact.links` |
| Copyright line | `footer.copyright` |

Section markers are objects, not strings — `{ num: '一', kanji: '概要', en: 'About' }`.
The same shape drives the index rail, the footer index, and the marker at the head
of each section, so adding a section means adding one entry to `nav.links` and one
`label` on the section's export.

Two fields are deliberately left blank, because nothing in the résumé backs them
and inventing them would put an unsupported claim on the page:

- **`skills.groups[].items[].level`** — the original mockup printed "Expert" /
  "Advanced" tags beside each skill. Fill one in and the vermilion tag appears on
  that row automatically.
- **`projects.items[].year`** — until you set one, the panel shows the project's
  ordinal (第一, 第二, 第三) instead.

To add a résumé download, drop the PDF into a `public/` folder and uncomment the
Résumé entry in `footer.links`.

## Navigation

There is no top bar. `DESIGN.md` explains why at length; the short version is that
a strip pinned to the viewport spends permanent space on an affordance the reader
needs for a moment, which is the opposite of what this system is for.

It is replaced by two things:

- **`IndexRail.vue`** — a fixed column on the right edge, section names in vertical
  Japanese type, marking whichever section is crossing the middle of the viewport.
  Desktop only (`hidden md:flex`). It retires itself over the footer, where its
  ink-on-paper colors would be invisible against the inverted block.
- **The footer index (目次)** — the same five links, and the *only* navigation
  below the `md` breakpoint. If you touch `SiteFooter.vue`, keep it.

## Design system

`DESIGN.md` is the source of truth. Its frontmatter tokens are transcribed into
`tailwind.config.js` — the 伝統色 palette, the 8px spacing unit, the 1120px
container, the 180px section gap, and the Shippori Mincho B1 / Zen Kaku Gothic New
type scale. Change `DESIGN.md` first, then mirror it into the config.

The rules that matter when adding anything new:

- **No rounded corners.** `borderRadius` is forced to `0rem`, `full` included.
- **No shadows.** Depth comes from tonal surfaces and hairline rules only.
- **One seal of red.** `secondary` (`#BE3A2B`, 銀朱) is a *mark*, not a color —
  the active rail item, the seal, numerals, status tags. Never a large field, never
  body text. On the inverted footer use `secondary-bright` (`#EC6D51`, 真朱)
  instead: the base vermilion only manages 3.3:1 on sumi and fails AA there.
- **Hairlines are warm, and they separate content.** `border-outline-variant` at
  1px, between job entries, project rows, contact rows, skill items — never as
  ornament. There are no decorative rules: no trailing stroke after a wordmark, no
  tick under a section marker, no divider between sections. Sections are separated
  by the 180px gap alone.
- **Ink is never `#000`.** `primary` is `#1A1714`.
- **Kanji goes on markers only.** Section labels, the index, numerals — never prose,
  and always paired with English. Every kanji link exposes an English accessible
  name; every kanji span carries `lang="ja"`.
- **Don't tighten the mincho.** Shippori Mincho is set with *positive* tracking.
  Negative letter-spacing closes its counters and flattens the brush terminals.

### Custom utilities

Tailwind 3.x ships no writing-mode utilities (they arrived in v4), and vertical type
is load-bearing here. `tailwind.config.js` registers them by hand:
`writing-vertical-rl`, `writing-horizontal-tb`, `text-upright`, `text-mixed`, and
`font-palt` (proportional kana metrics).

### Reference files

`code.html` and `screen.png` are the original Stitch mockup and its render, built
against the superseded **Mono-Editorial** system — a Western editorial design with
EB Garamond, a burgundy accent, and a sticky top nav. They are kept only as a record
of where the site started and no longer describe it. Neither is part of the build;
Tailwind only scans `index.html` and `src/`.

## Deploying

`npm run build` emits a fully static `dist/`. It needs no server, so it hosts on
GitHub Pages, Netlify, Cloudflare Pages, or any static host. `vite.config.js` sets
`base: './'` so the build also works when served from a subpath such as
`username.github.io/portfolio/`.
