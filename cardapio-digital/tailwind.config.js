/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        brand: ['"Baloo Bhai 2"', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#D1102D',
          dark: '#A50D22',
          light: '#F5D5DA',
          onDark: '#FF5C70',
        },
        cashback: {
          DEFAULT: '#73419A',
          light: '#EAE3F0',
        },
        pix: {
          DEFAULT: '#37B4AA',
          light: '#9EEAE4',
        },
        nubank: '#820AD1',
        neutral: {
          900: '#2A2A2A',
          700: '#5A5A5A',
          300: '#D7D8DD',
          100: '#EBEBEB',
          0: '#FFFFFF',
        },
        // Superfícies do modo escuro (não fazem parte da lib do Figma)
        dark: {
          bg: '#121212',
          surface: '#1E1E1E',
          line: '#2E2E2E',
          muted: '#A6A6A6',
        },
        success: {
          DEFAULT: '#52A449',
          dark: '#095E19',
        },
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
