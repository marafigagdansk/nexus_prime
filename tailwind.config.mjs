/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Paleta corporativa da Nexus Prime
        nexus: {
          primary: '#032542',    // Azul marinho profundo - fundos escuros e textos
          action: '#2d8bba',     // Azul vibrante - botões e CTAs
          support: '#326084',    // Azul intermediário - bordas e elementos secundários
          light: '#F8FAFC',      // Fundo principal claro
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(3, 37, 66, 0.12)',
        'glass-lg': '0 16px 48px 0 rgba(3, 37, 66, 0.18)',
        card: '0 4px 24px rgba(3, 37, 66, 0.08)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
