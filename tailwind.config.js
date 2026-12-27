/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#fbf9f5',
        ice: '#f4efe7',
        paper: '#fffaf3',
        surface: '#ffffff',
        mist: '#e7dfd3',
        ink: '#1b1611',
        inkDeep: '#120e0a',
        body: '#5a5147',
        hint: '#776c61',
        accent: '#c93b6b',
        accentDark: '#a62b55',
        blush: '#f5b8cb',
        blushSoft: '#fdeef2',
        peach: '#e58863',
      },
      fontFamily: {
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
