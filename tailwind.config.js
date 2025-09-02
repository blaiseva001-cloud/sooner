/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      animation: {
        'gradient': 'gradient 15s ease infinite',
      },
      colors: {
        primary: {
          50: '#d2e5fa',
          100: '#aed1f5',
          200: '#8abef0',
          300: '#66aaeb',
          400: '#4296e6',
          500: '#298cb5',
          600: '#1e87b0',
          700: '#1a7598',
          800: '#166380',
          900: '#125168',
        },
        dark: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#09121e',
        }
      },
    },
  },
  plugins: [],
}