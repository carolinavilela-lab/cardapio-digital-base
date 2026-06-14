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
          DEFAULT: '#D1102D',
          dark: '#A50D22',
          light: '#F5D5DA',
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
