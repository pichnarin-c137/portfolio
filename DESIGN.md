---
name: Mono-Editorial
colors:
  surface: '#faf9f7'
  surface-dim: '#dadad8'
  surface-bright: '#faf9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f1'
  surface-container: '#efeeec'
  surface-container-high: '#e9e8e6'
  surface-container-highest: '#e3e2e0'
  on-surface: '#1a1c1b'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#af2b3e'
  on-secondary: '#ffffff'
  secondary-container: '#fd6673'
  on-secondary-container: '#680018'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1c1b1a'
  on-tertiary-container: '#868382'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffdada'
  secondary-fixed-dim: '#ffb3b5'
  on-secondary-fixed: '#40000b'
  on-secondary-fixed-variant: '#8e0f28'
  tertiary-fixed: '#e6e2df'
  tertiary-fixed-dim: '#cac6c4'
  on-tertiary-fixed: '#1c1b1a'
  on-tertiary-fixed-variant: '#484645'
  background: '#faf9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e3e2e0'
typography:
  display-lg:
    fontFamily: EB Garamond
    fontSize: 72px
    fontWeight: '500'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: EB Garamond
    fontSize: 48px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-edge: 40px
  section-gap: 120px
---

## Brand & Style

The design system is built upon the principles of high-end editorial design and premium tech journalism. It prioritizes information hierarchy, intellectual clarity, and a "quiet luxury" aesthetic. The target audience values long-form content, technical depth, and a distraction-free reading experience.

The design style is a blend of **Minimalism** and **High-Contrast Bold**. It utilizes generous whitespace (negative space) as a structural element rather than a void. The visual tone is authoritative yet sophisticated, characterized by asymmetrical layouts that break the monotony of standard digital grids, evoking the feeling of a physical, printed journal.

## Colors

The palette is strictly curated to ensure maximum readability and a premium feel. 

- **Primary:** A deep charcoal (#1A1A1A) used for primary headers and body text. Avoid pure black to reduce eye strain while maintaining high contrast.
- **Secondary (Accent):** A refined burgundy (#800020) used sparingly for key call-to-actions, category tags, or active states.
- **Neutral (Background):** An off-white, paper-like tint (#F9F8F6) provides a warm, sophisticated backdrop that feels more organic than pure white.
- **Dividers:** Fine, low-opacity lines (#D1D1D1) are used to delineate sections without creating visual noise.

## Typography

This design system relies on a sophisticated "Serif/Sans" pairing to drive hierarchy. 

**EB Garamond** is used for all major headlines and display text. It should be set with tight leading to maintain a cohesive visual block. For large display sizes, use slight negative letter-spacing to enhance the "printed" look.

**Hanken Grotesk** serves as the utilitarian workhorse for body copy, labels, and UI elements. Its contemporary, clean geometry contrasts with the classical nature of the serif. 

Use the `label-caps` style for category markers and overlines to provide a modern, structural contrast to the flowing serif headlines.

## Layout & Spacing

The layout utilizes a **12-column asymmetrical grid**. While elements align to the grid, they should frequently skip the first column or span unusual column counts (e.g., a 7-column main article with a 3-column sidebar) to create "breathing room" and visual interest.

- **Desktop:** 12 columns, 32px gutters, 40px minimum margins. Use large vertical gaps (120px+) between major sections to emphasize the editorial focus.
- **Tablet:** 8 columns, 24px gutters, 32px margins.
- **Mobile:** 4 columns, 16px gutters, 20px margins. Headlines scale down significantly to ensure readability without excessive wrapping.

Alignment should be primarily left-aligned to maintain a strong "axis" of readability.

## Elevation & Depth

This design system avoids shadows entirely. Depth is communicated through **Tonal Layers** and **Spatial Separation**.

- **Surfaces:** All elements sit on the base neutral layer. Use the secondary background color (a slightly darker tint of the off-white) only for distinct functional blocks like code snippets or pull-quotes.
- **Dividers:** Use 1px solid lines to separate content vertically or horizontally. These lines should feel like hairline rules in a magazine.
- **Interaction:** Depth is signaled by color shifts (e.g., text changing from charcoal to burgundy) rather than physical lifts or shadows.

## Shapes

The shape language is strictly **Sharp**. 

There are no rounded corners in this design system. All containers, buttons, input fields, and image frames must use 90-degree angles. This reinforces the architectural, grid-based nature of the editorial style.

## Components

### Buttons
Buttons are rectangular with 0px radius.
- **Primary:** Solid Charcoal background with Neutral text.
- **Secondary:** Transparent background with a 1px Charcoal border.
- **Text Button:** Bold Sans-Serif with a 1px underline, using the Accent color for hover states.

### Input Fields
Inputs consist of a bottom border only (1px Charcoal), mimicking a signature line. Labels use the `label-caps` style and sit above the line. Error states transition the bottom border to the Accent color.

### Cards
Cards do not have borders or shadows. They are defined by their content's alignment to the grid and a hairline divider at the top. Images within cards should always be full-width to the card container.

### Lists
Lists are separated by full-bleed hairline dividers. Use the `label-caps` style for list headers and ensure generous vertical padding (24px+) between list items to maintain the "premium" feel.

### Pull-Quotes
A signature component: set in large EB Garamond, italicized, and centered or asymmetrically placed. Use a 2px vertical line of the Accent color to the left to denote the quote.