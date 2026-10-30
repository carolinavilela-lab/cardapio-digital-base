// As cores vêm das variáveis CSS em src/theme/tokens.css (uma por marca).
const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        brand: ['"Baloo Bhai 2"', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: token('primary'),
          dark: token('primary-dark'),
          light: token('primary-light'),
        },
        cashback: {
          DEFAULT: token('cashback'),
          light: token('cashback-light'),
        },
        pix: {
          DEFAULT: token('pix'),
          light: token('pix-light'),
          subtle: token('pix-subtle'),
        },
        nubank: {
          DEFAULT: token('nubank'),
          light: token('nubank-light'),
        },
        neutral: {
          900: token('neutral-900'),
          700: token('neutral-700'),
          300: token('neutral-300'),
          100: token('neutral-100'),
          0: token('neutral-0'),
        },
        success: {
          DEFAULT: token('success'),
          dark: token('success-dark'),
        },
        backdrop: token('backdrop'),
      },
      borderRadius: {
        sm: '8px',
        xl: '24px',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
