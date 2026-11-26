/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        navy: '#0B1F33',
        ocean: '#087EAA',
        aqua: '#21C7C5',
        fresh: '#27AE83',
        surface: '#F5F8FA',
        warning: '#F2A93B',
        danger: '#E45D5D',
      },
    },
  },
  plugins: [],
};
