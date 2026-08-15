/**
 * Mono-Editorial design system.
 *
 * Tokens are transcribed from DESIGN.md frontmatter (the source of truth) and
 * match the Stitch mockup in code.html one for one. Do not hand-tune values
 * here — change DESIGN.md first, then mirror it.
 */
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        'inverse-surface': '#2f3130',
        'on-background': '#1a1c1b',
        'on-error': '#ffffff',
        'tertiary-fixed': '#e6e2df',
        'on-secondary-container': '#680018',
        'primary-fixed-dim': '#c8c6c5',
        'surface-tint': '#5f5e5e',
        'primary-fixed': '#e5e2e1',
        tertiary: '#000000',
        'surface-container-low': '#f4f3f1',
        'inverse-primary': '#c8c6c5',
        'surface-container-highest': '#e3e2e0',
        'secondary-container': '#fd6673',
        'on-tertiary': '#ffffff',
        'surface-container-lowest': '#ffffff',
        'surface-variant': '#e3e2e0',
        'primary-container': '#1c1b1b',
        'surface-dim': '#dadad8',
        'surface-container-high': '#e9e8e6',
        'on-secondary-fixed': '#40000b',
        outline: '#747878',
        background: '#faf9f7',
        'on-tertiary-fixed-variant': '#484645',
        'tertiary-fixed-dim': '#cac6c4',
        'on-primary-container': '#858383',
        'surface-bright': '#faf9f7',
        primary: '#000000',
        'outline-variant': '#c4c7c7',
        'on-primary': '#ffffff',
        'tertiary-container': '#1c1b1a',
        'on-error-container': '#93000a',
        secondary: '#af2b3e',
        'surface-container': '#efeeec',
        'on-surface-variant': '#444748',
        'on-primary-fixed-variant': '#474746',
        'error-container': '#ffdad6',
        'secondary-fixed-dim': '#ffb3b5',
        'secondary-fixed': '#ffdada',
        error: '#ba1a1a',
        'on-primary-fixed': '#1c1b1b',
        'on-tertiary-container': '#868382',
        'on-secondary-fixed-variant': '#8e0f28',
        'inverse-on-surface': '#f1f1ef',
        'on-tertiary-fixed': '#1c1b1a',
        surface: '#faf9f7',
        'on-surface': '#1a1c1b',
        'on-secondary': '#ffffff',
      },
      // "The shape language is strictly Sharp." — DESIGN.md
      borderRadius: {
        DEFAULT: '0rem',
        lg: '0rem',
        xl: '0rem',
        full: '0rem',
      },
      spacing: {
        unit: '8px',
        'section-gap': '120px',
        gutter: '32px',
        'margin-edge': '40px',
        'container-max': '1200px',
      },
      // Declared explicitly so `max-w-container-max` resolves regardless of
      // whether the Tailwind version folds the spacing scale into maxWidth.
      maxWidth: {
        'container-max': '1200px',
      },
      fontFamily: {
        'label-caps': ['Hanken Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'headline-lg': ['EB Garamond', 'ui-serif', 'Georgia', 'serif'],
        'body-lg': ['Hanken Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'headline-md': ['EB Garamond', 'ui-serif', 'Georgia', 'serif'],
        'headline-lg-mobile': ['EB Garamond', 'ui-serif', 'Georgia', 'serif'],
        'display-lg': ['EB Garamond', 'ui-serif', 'Georgia', 'serif'],
        'body-md': ['Hanken Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'label-caps': ['12px', { lineHeight: '1.0', letterSpacing: '0.1em', fontWeight: '700' }],
        'headline-lg': ['48px', { lineHeight: '1.2', fontWeight: '500' }],
        'body-lg': ['20px', { lineHeight: '1.6', fontWeight: '400' }],
        'headline-md': ['32px', { lineHeight: '1.3', fontWeight: '500' }],
        'headline-lg-mobile': ['32px', { lineHeight: '1.2', fontWeight: '500' }],
        'display-lg': ['72px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '500' }],
        'body-md': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
      },
    },
  },
  plugins: [],
}
