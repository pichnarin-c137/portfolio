/**
 * Yohaku (余白) design system.
 *
 * Tokens are transcribed from DESIGN.md frontmatter (the source of truth). Do
 * not hand-tune values here — change DESIGN.md first, then mirror it.
 */
import plugin from 'tailwindcss/plugin'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        background: '#f5f2ea',
        'on-background': '#1a1714',
        surface: '#f5f2ea',
        'surface-bright': '#fbf9f4',
        'surface-dim': '#e5e0d2',
        'surface-container-lowest': '#fbf9f4',
        'surface-container-low': '#f1ede3',
        'surface-container': '#ede9de',
        'surface-container-high': '#e5e0d2',
        'surface-container-highest': '#ddd7c7',
        'surface-variant': '#e5e0d2',
        'on-surface': '#1a1714',
        'on-surface-variant': '#55504a',
        'inverse-surface': '#1a1714',
        'inverse-on-surface': '#f5f2ea',
        // Sits on the washi-tint project panel and nowhere else. Kept dark
        // enough to clear 3:1 at display size with margin to spare.
        outline: '#7d766b',
        'outline-variant': '#d6d0c4',
        primary: '#1a1714',
        'on-primary': '#f5f2ea',
        'primary-container': '#2a2621',
        'on-primary-container': '#d6d0c4',
        'inverse-primary': '#d6d0c4',
        secondary: '#be3a2b',
        // 真朱 shinshu — vermilion for the inverted footer only. Base ginshu
        // manages 3.3:1 on sumi and fails AA; this reaches 5.9:1.
        'secondary-bright': '#ec6d51',
        'on-secondary': '#f5f2ea',
        'secondary-container': '#f0d5cd',
        'on-secondary-container': '#5c1710',
        tertiary: '#1b4b5a',
        'on-tertiary': '#f5f2ea',
        'tertiary-container': '#d3dfe4',
        'on-tertiary-container': '#0d2730',
        error: '#a52a1f',
        'on-error': '#f5f2ea',
        'error-container': '#f0d5cd',
        'on-error-container': '#5c1710',
      },
      // "Strictly sharp. No rounded corners anywhere." — DESIGN.md
      borderRadius: {
        DEFAULT: '0rem',
        lg: '0rem',
        xl: '0rem',
        full: '0rem',
      },
      spacing: {
        unit: '8px',
        'section-gap': '180px',
        gutter: '32px',
        'margin-edge': '56px',
        'rail-width': '72px',
        'container-max': '1120px',
      },
      // Declared explicitly so `max-w-container-max` resolves regardless of
      // whether the Tailwind version folds the spacing scale into maxWidth.
      maxWidth: {
        'container-max': '1120px',
      },
      fontFamily: {
        'display-xl': ['Shippori Mincho B1', 'ui-serif', 'Georgia', 'serif'],
        'display-lg': ['Shippori Mincho B1', 'ui-serif', 'Georgia', 'serif'],
        'headline-lg': ['Shippori Mincho B1', 'ui-serif', 'Georgia', 'serif'],
        'headline-lg-mobile': ['Shippori Mincho B1', 'ui-serif', 'Georgia', 'serif'],
        'headline-md': ['Shippori Mincho B1', 'ui-serif', 'Georgia', 'serif'],
        'kanji-mark': ['Shippori Mincho B1', 'ui-serif', 'Georgia', 'serif'],
        'body-lg': ['Zen Kaku Gothic New', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'body-md': ['Zen Kaku Gothic New', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'label-caps': ['Zen Kaku Gothic New', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'vertical-label': ['Zen Kaku Gothic New', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // System stack on purpose — the closing block's terminal voice costs no
        // extra font download.
        terminal: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        'display-xl': ['80px', { lineHeight: '1.2', letterSpacing: '0.01em', fontWeight: '500' }],
        'display-lg': ['64px', { lineHeight: '1.25', letterSpacing: '0.01em', fontWeight: '500' }],
        'headline-lg': ['40px', { lineHeight: '1.35', letterSpacing: '0.01em', fontWeight: '500' }],
        'headline-lg-mobile': [
          '28px',
          { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '500' },
        ],
        'headline-md': ['26px', { lineHeight: '1.45', letterSpacing: '0.01em', fontWeight: '500' }],
        'kanji-mark': ['22px', { lineHeight: '1.0', letterSpacing: '0.1em', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '1.9', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '1.9', fontWeight: '400' }],
        'label-caps': ['11px', { lineHeight: '1.0', letterSpacing: '0.18em', fontWeight: '500' }],
        'vertical-label': ['13px', { lineHeight: '1.0', letterSpacing: '0.2em', fontWeight: '500' }],
        terminal: ['14px', { lineHeight: '1.7', letterSpacing: '0.02em', fontWeight: '400' }],
      },
    },
  },
  plugins: [
    // Tailwind 3.x ships no writing-mode utilities (they arrived in v4), and
    // tategaki is load-bearing here — the index rail and the section marks are
    // both set vertically. Registered by hand rather than scattered as
    // arbitrary `[writing-mode:vertical-rl]` values across the components.
    plugin(({ addUtilities }) => {
      addUtilities({
        '.writing-vertical-rl': { 'writing-mode': 'vertical-rl' },
        '.writing-horizontal-tb': { 'writing-mode': 'horizontal-tb' },
        '.text-upright': { 'text-orientation': 'upright' },
        '.text-mixed': { 'text-orientation': 'mixed' },
        // Proportional kana metrics; without it Japanese glyphs sit in fixed
        // em boxes and open visible gaps around punctuation.
        '.font-palt': { 'font-feature-settings': "'palt' 1" },
        // Dissolves an image's bottom edge into the page. The hero portrait
        // relies on it: multiply hides the studio backdrop, but the photo's own
        // bottom crop is still a hard horizontal cut without this.
        '.mask-fade-b': {
          'mask-image': 'linear-gradient(to bottom, #000 68%, transparent 97%)',
          '-webkit-mask-image': 'linear-gradient(to bottom, #000 68%, transparent 97%)',
        },
      })
    }),
  ],
}
