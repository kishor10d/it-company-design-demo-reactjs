/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Xcel Tech palette (red on near-black & white).
        // Change the brand colour here and every page follows.
        d1: {
          ink: '#120d0f', //      headings, dark backgrounds
          'ink-2': '#1d1619', //  dark cards
          brand: '#d73438', //    primary red (buttons, accents)
          'brand-dark': '#b0262a', // hover / gradient end
          tint: '#fbf2f2', //     light red wash for hovers & soft panels
          night: '#0a0708', //    hero background
          mist: '#f5f5f6', //     light grey sections
        },
      },
    },
  },
  plugins: [],
};
