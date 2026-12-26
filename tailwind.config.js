/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050506',
        charcoal: '#0D0D10',
        graphite: '#15151A',
        chalk: '#F6F5F2',
        crimson: {
          DEFAULT: '#FF1F2D',
          deep: '#B80F1E',
          glow: '#FF3B47',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Oswald', 'sans-serif'],
        heading: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        body: ['Inter', 'Manrope', 'sans-serif'],
      },
      letterSpacing: {
        monumental: '0.02em',
        editorial: '0.18em',
        ultra: '0.28em',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
