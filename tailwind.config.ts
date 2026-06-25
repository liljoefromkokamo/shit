import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        nebula: '#1a0b2e',
        solargold: '#D4AF37',
      },
      fontFamily: {
        sans: ['var(--font-space)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'],
      }
    },
  },
  plugins: [],
}

export default config