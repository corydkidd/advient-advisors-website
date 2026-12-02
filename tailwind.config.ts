import type { Config } from "tailwindcss";

// Advient 2026 ("Engineer's ledger"). Values mirror the design system's
// tokens/colors.css, tokens/typography.css and tokens/spacing.css.
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ground: '#E9EDF0',
        paper: '#FFFFFF',
        ink: '#16181B',
        slate: '#3D4A56',
        mute: '#6B7883',
        'rule-mid': '#98A2AC',
        'rule-hair': '#C3CAD1',
        steel: '#24425F',
        'steel-hover': '#1B3349',
        'steel-press': '#132536',
        // Oxblood is large-emphasis only: type at 30px and above.
        oxblood: '#8C1D18',
      },
      fontFamily: {
        display: ['Bitter', 'Georgia', 'Times New Roman', 'serif'],
        body: ['Bitter', 'Georgia', 'Times New Roman', 'serif'],
        ui: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        // DM Mono is for figures only.
        figure: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'web-hero': ['60px', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
        'web-body': ['21px', { lineHeight: '1.6' }],
        'web-ui': ['16px', { lineHeight: '1.5' }],
        'web-caption': ['14px', { lineHeight: '1.5' }],
      },
      borderRadius: {
        none: '0',
        DEFAULT: '0',
        sm: '0',
        md: '0',
        lg: '0',
        xl: '0',
        full: '0',
      },
      boxShadow: {
        DEFAULT: 'none',
      },
      maxWidth: {
        site: '1240px',
      },
    },
  },
  plugins: [],
};

export default config;
