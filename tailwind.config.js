/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080809",
        "surface-alt": "#0D0D0F",
        surface: "#121215",
        "surface-elevated": "#18181C",
        bone: "#ECE8E1",
        stone: "#8E8A84",
        champagne: "#E6C79C",
        "surface-border": "rgba(236, 232, 225, 0.09)",
        "surface-border-strong": "rgba(236, 232, 225, 0.16)",
        red: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#F87171',
          500: '#E5484D',
          600: '#C81E2B',
          700: '#9E1420',
          800: '#7D101A',
          900: '#5C0B13',
          950: '#360509',
          primary: '#C81E2B',
          accent: '#D92B38',
          glow: 'rgba(200, 30, 43, 0.35)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        condensed: ['Anton', 'Bebas Neue', 'Oswald', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'red-gradient': 'linear-gradient(135deg, #D92B38 0%, #C81E2B 50%, #7D101A 100%)',
        'subtle-grid': 'linear-gradient(to right, rgba(236, 232, 225, 0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 232, 225, 0.025) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
