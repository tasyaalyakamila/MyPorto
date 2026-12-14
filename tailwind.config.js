/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#fbf8f3',
        cream: '#f4ede2',
        espresso: '#3d281e',
        espressoDeep: '#241610',
        inkMuted: '#6e5a4f',
        mist: '#e5dacb',
        softPink: '#f4c7d0',
        blush: '#fae6ea',
        roseAccent: '#c85a70',
        roseDeep: '#a94459',
        powderBlue: '#bcd2ec',
        skyMist: '#e7eff9',
        butterYellow: '#f5ecb8',
        kraft: '#d9cbb8',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
