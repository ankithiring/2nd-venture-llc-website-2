/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dynamic Design System Tokens linked to CSS Variables
        surface: 'var(--bg-surface)',
        'surface-subtle': 'var(--bg-surface-subtle)',
        'text-primary': 'var(--text-primary)',
        'text-muted': 'var(--text-muted)',
        primary: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        'border-theme': 'var(--border-color)',
        
        // Brand Primary Accent with full opacity support (/10, /20, /50 etc.) - Trust Blue
        'brand-accent': 'rgb(var(--accent-primary-rgb, 59 130 246) / <alpha-value>)',
        'brand-accent-hover': 'var(--accent-hover)',
        'brand-accent-subtle': 'var(--accent-subtle)',

        // Brand Secondary Harmonious Accent with full opacity support
        'brand-secondary': 'rgb(var(--accent-secondary-rgb, 96 165 250) / <alpha-value>)',
        'brand-secondary-subtle': 'var(--accent-secondary-subtle)',
        'brand-secondary-border': 'var(--accent-secondary-border)',

        // Seamless aliases so all components automatically harmonize with opacity
        'brand-red': 'rgb(var(--accent-primary-rgb, 59 130 246) / <alpha-value>)',
        'trust-blue': 'rgb(var(--accent-primary-rgb, 59 130 246) / <alpha-value>)',
      },
      backgroundColor: {
        base: 'var(--bg-base)',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-accent': '0 0 25px -4px var(--accent-glow)',
        'glow-accent-lg': '0 0 40px -4px var(--accent-glow)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
