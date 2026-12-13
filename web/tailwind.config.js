/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        fraunces: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        jakarta: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Design 1 — Corporate Clean (live site): Sumago-style red on near-black & white.
        // Change the brand colour here and every Design 1 page follows.
        d1: {
          ink: '#120d0f', //      headings, dark backgrounds
          'ink-2': '#1d1619', //  dark cards
          brand: '#d73438', //    primary red (buttons, accents)
          'brand-dark': '#b0262a', // hover / gradient end
          tint: '#fbf2f2', //     light red wash for hovers & soft panels
          night: '#0a0708', //    hero background
          mist: '#f5f5f6', //     light grey sections
        },
        // Design 2 — Dark Tech (indigo → violet on near-black)
        d2: { bg: '#07080d', panel: '#0e1020', indigo: '#5b6cff', violet: '#a855f7', lilac: '#a5b4fc' },
        // Design 3 — Editorial Modern (rust on cream)
        d3: { cream: '#f4efe6', sand: '#e9dfcf', ink: '#141414', rust: '#d9542b', sage: '#6b7f5e' },
      },
    },
  },
  plugins: [],
};
