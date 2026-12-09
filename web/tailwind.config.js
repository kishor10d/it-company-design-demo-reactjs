/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        fraunces: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Design 1 — Corporate Clean
        d1: { navy: '#0b1f44', 'navy-2': '#13295a', blue: '#2563eb', 'blue-dark': '#1d4ed8', sky: '#eff5ff' },
        // Design 2 — Dark Tech
        d2: { bg: '#07080d', panel: '#0e1020', indigo: '#5b6cff', violet: '#a855f7', lilac: '#a5b4fc' },
        // Design 3 — Editorial Modern
        d3: { cream: '#f4efe6', sand: '#e9dfcf', ink: '#141414', rust: '#d9542b', sage: '#6b7f5e' },
      },
    },
  },
  plugins: [],
};
