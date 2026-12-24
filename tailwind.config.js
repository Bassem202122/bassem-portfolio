/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: { ink: '#0b0d12', panel: '#141821', lime: '#a8f36b', muted: '#9298a7' },
    fontFamily: { sans: ['Inter', 'Cairo', 'sans-serif'] },
    boxShadow: { glow: '0 0 60px rgba(168,243,107,.12)' }
  }},
  plugins: []
}