---
name: Yohaku
colors:
  background: '#f5f2ea'
  on-background: '#1a1714'
  surface: '#f5f2ea'
  surface-bright: '#fbf9f4'
  surface-dim: '#e5e0d2'
  surface-container-lowest: '#fbf9f4'
  surface-container-low: '#f1ede3'
  surface-container: '#ede9de'
  surface-container-high: '#e5e0d2'
  surface-container-highest: '#ddd7c7'
  surface-variant: '#e5e0d2'
  on-surface: '#1a1714'
  on-surface-variant: '#55504a'
  inverse-surface: '#1a1714'
  inverse-on-surface: '#f5f2ea'
  outline: '#7d766b'
  outline-variant: '#d6d0c4'
  primary: '#1a1714'
  on-primary: '#f5f2ea'
  primary-container: '#2a2621'
  on-primary-container: '#d6d0c4'
  inverse-primary: '#d6d0c4'
  secondary: '#be3a2b'
  secondary-bright: '#ec6d51'
  on-secondary: '#f5f2ea'
  secondary-container: '#f0d5cd'
  on-secondary-container: '#5c1710'
  tertiary: '#1b4b5a'
  on-tertiary: '#f5f2ea'
  tertiary-container: '#d3dfe4'
  on-tertiary-container: '#0d2730'
  error: '#a52a1f'
  on-error: '#f5f2ea'
  error-container: '#f0d5cd'
  on-error-container: '#5c1710'
typography:
  display-xl:
    fontFamily: Shippori Mincho B1
    fontSize: 80px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  display-lg:
    fontFamily: Shippori Mincho B1
    fontSize: 64px
    fontWeight: '500'
    lineHeight: '1.25'
    letterSpacing: 0.01em
  headline-lg:
    fontFamily: Shippori Mincho B1
    fontSize: 40px
    fontWeight: '500'
    lineHeight: '1.35'
    letterSpacing: 0.01em
  headline-lg-mobile:
    fontFamily: Shippori Mincho B1
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Shippori Mincho B1
    fontSize: 26px
    fontWeight: '500'
    lineHeight: '1.45'
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Zen Kaku Gothic New
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.9'
  body-md:
    fontFamily: Zen Kaku Gothic New
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.9'
  label-caps:
    fontFamily: Zen Kaku Gothic New
    fontSize: 11px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.18em
  kanji-mark:
    fontFamily: Shippori Mincho B1
    fontSize: 22px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  terminal:
    fontFamily: ui-monospace
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.7'
    letterSpacing: 0.02em
  vertical-label:
    fontFamily: Zen Kaku Gothic New
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.2em
spacing:
  unit: 8px
  container-max: 1120px
  gutter: 32px
  margin-edge: 56px
  section-gap: 180px
  rail-width: 72px
---

## Brand & Style

The system is named for **余白 (yohaku)** — the blank of a page, and by extension
*yohaku-no-bi*, the beauty of that blank. It is built on three principles borrowed
from Japanese composition, and every rule below is downstream of one of them.

- **間 (ma)** — the interval. Space is not what's left over after the content; it
  is a compositional element with its own weight. Intervals should be large, and
  they should be *uneven* — a page where every gap is identical has rhythm but no
  breath.
- **簡素 (kanso)** — simplicity through elimination. Nothing decorative survives
  unless it carries meaning. This is why the site has no navigation bar: a strip
  pinned to the top of the viewport spends permanent space on an affordance the
  reader needs for a moment.
- **不均整 (fukinsei)** — asymmetry. Centered, balanced layouts read as static.
  Content sits off-axis; rules stop short of the margin rather than spanning it.

The tone is quiet and deliberate — closer to a letterpress book than a web page.

## Colors

The palette is drawn from **伝統色 (dentōshoku)**, the traditional Japanese color
names, and is deliberately small: paper, ink, and one red.

- **生成り (kinari) `#F5F2EA`** — unbleached washi. The base surface. Warmer and
  more yellow than a neutral off-white, which is the entire point; a cool white
  reads as a screen, a warm one reads as paper.
- **墨 (sumi) `#1A1714`** — ink. Never `#000000`. Ground sumi is a warm,
  slightly transparent black, and pure black on warm paper looks like a hole in it.
- **鈍色 (nibiiro) `#55504A`** — the muted gray for secondary text.
- **銀朱 (ginshu) `#BE3A2B`** — vermilion, the color of a hanko seal. The only
  saturated color in the system.
- **真朱 (shinshu) `#EC6D51`** — the same red, opened up for use *on sumi*. Ginshu
  manages only 3.3:1 against the ink ground and fails AA there; shinshu reaches
  5.9:1. Use it in the inverted footer and nowhere else — on paper it is too weak.
- **Rules `#D6D0C4`** — hairlines are *warm*. A cool gray rule on warm paper is
  the single most common way this palette gets broken.

### The one-seal rule

Vermilion is a **mark, not a color**. It appears the way a seal appears on a
document: small, deliberate, and rarely. Permitted uses are the active rail item,
the seal mark, section numerals, status tags, and hover states. It is never a
background for anything larger than a tag, and never used for body text.

`#BE3A2B` on `#F5F2EA` measures **4.88:1** — it clears WCAG AA for normal text,
which is what makes it safe on the small labels where it does most of its work.
Do not lighten it past `#C7402F` (4.53:1), below which it stops passing.

## Typography

A **mincho / gothic** pairing — the Japanese counterpart to serif / sans, and the
same division of labor: mincho carries the voice, gothic carries the information.

**Shippori Mincho B1** sets all headlines and display text. It is a mincho with
visible brush-stroke terminals, so it needs room: set it with **positive** letter
spacing (`0.01em`). Never tighten it. Negative tracking closes the counters and
flattens exactly the stroke modulation that makes the face worth using.

**Zen Kaku Gothic New** sets body copy, labels, and UI. Its body leading is
**1.9** — considerably looser than a Latin-only system would use. This follows
Japanese setting convention and is also the cheapest way to build ma *inside* a
paragraph rather than only between blocks.

Both faces carry Latin and Japanese glyphs, so a bilingual label sets in one
family without a fallback seam. Body text runs `font-feature-settings: 'palt' 1`
for proportional kana metrics.

Use `label-caps` for English overlines, `kanji-mark` for the kanji half of a
section marker, and `vertical-label` for text set in vertical mode.

## Language

Kanji appears on **markers only** — section labels, the index, numerals. All prose
is English. The kanji is a typographic device that signals the system's origin; it
is not a claim that the site is Japanese, and it must never carry information a
reader would miss by not reading it. Every kanji marker is paired with its English
equivalent, and every kanji link exposes its English name to assistive technology.

## Layout & Spacing

A **12-column asymmetrical grid**, deliberately under-filled. Content spans fewer
columns than it could and starts off the first column, so the blank at the edges is
structural rather than accidental.

- **Desktop:** 12 columns, 32px gutters, 56px minimum margins, 1120px maximum
  measure. 180px between major sections.
- **Tablet:** 8 columns, 24px gutters, 40px margins.
- **Mobile:** 4 columns, 16px gutters, 24px margins. Section gaps compress to
  ~96px; headlines step down to `headline-lg-mobile`.

The right edge reserves `rail-width` (72px) on desktop for the fixed vertical index.
Content must never run underneath it.

Alignment is left, on a strong vertical axis. The exception is vertical (tategaki)
type, which reads top-to-bottom and is reserved for the index rail and section marks.

## Elevation & Depth

No shadows. Depth is **tonal layering** and **interval** only.

- Functional blocks (project panels, quotes) sit on a washi tint one step up from
  the base surface.
- Hairline rules at 1px, in the warm rule color, never heavier — and only where
  they separate content. See Components → Rules.
- The closing footer inverts to sumi — the one dark field on the page, which works
  because it terminates the document rather than interrupting it.
- Interaction is signaled by a shift to vermilion, never by a lift.

## Shapes

Strictly **sharp**. No rounded corners anywhere — containers, tags, images, the seal.
`borderRadius` is forced to `0` at every step of the scale, `full` included. The
right angle is what makes the grid and the seal read as printed rather than rendered.

## Components

### Index Rail
Replaces the navigation bar. Fixed to the right edge, vertically centered, with each
section's kanji set in `vertical-rl` writing mode. The active section — the one
crossing the viewport's middle — is marked in vermilion and given a short tick rule.
Desktop only; on mobile the footer index takes over.

### Seal Mark
A sharp vermilion square holding vertical type, used **once** per page. It is the
signature at the end of a document, and its power is entirely in its scarcity.

### Section Marker
Kanji numeral, then the kanji name, then the English name in `label-caps` beneath.
Sticky on desktop so the marker stays with the reader down a long column.

### Rules
**A rule must separate content, never decorate it.** Hairlines are allowed only
between things a reader would otherwise run together — one job entry and the next,
one project row and the next, the rows of a contact list, the items of a skill list.

There are no ornamental rules: no trailing stroke after a wordmark, no tick beneath
a section marker, no divider between sections. Those were tempting because a thin
line looks tasteful, but a rule drawn where nothing needs separating is decoration
pretending to be structure — and in a system whose whole claim is that blank space
does the work, it is the blank space that should divide one section from the next.
Sections are separated by the 180px `section-gap` and nothing else.

### Lists
Separated by hairlines, with 24px+ vertical padding. Bullet markers are a small
vermilion square, not an em-dash or a disc.

### Tags
Rectangular, 1px warm border, `label-caps` type. A status tag inverts to solid
vermilion — this is the tag equivalent of a seal, so only one kind of thing gets it.

### Links
Body links carry a 1px underline in the rule color, shifting to vermilion on hover.
No color change without the underline; no underline removal on hover.
