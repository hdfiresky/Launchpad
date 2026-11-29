/** @type {import('tailwindcss').Config} */
export default {
  // The theme swap sets `.dark` on <html> before first paint, in index.html.
  darkMode: 'class',
  content: [
    './index.html',
    './*.ts',
    './*.tsx',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './data/**/*.ts',
  ],
  theme: {
    extend: {
      // Palette taken from the Problembuddy mark: violet and teal on paper.
      colors: {
        paper: '#FAF6EF',
        ink: '#1A1721',
        muted: '#6F6A5E',
        hairline: '#E7DFD2',
        surface: '#FFFDF8',
        accent: '#4F47BE',
        jade: '#00786A',
        night: '#131118',
        bone: '#F2EDE4',
        'night-muted': '#9C95A9',
        'night-line': '#2A2632',
        'night-surface': '#1A1720',
        'night-accent': '#8F87EC',
        'night-jade': '#2FD3B2',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      screens: {
        '3xl': '1920px',
        '4xl': '2560px',
      },
    },
  },
  plugins: [],
};
