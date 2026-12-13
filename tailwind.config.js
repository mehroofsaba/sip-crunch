/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        vanilla: '#FBF1E3',
        cream: '#FFF8EE',
        paper: '#F8EEDC',
        espresso: { DEFAULT: '#4A2C21', soft: '#7A5A48' },
        strawberry: { DEFAULT: '#F2A0AE', deep: '#E0657B', light: '#FBD5DB' },
        pistachio: { DEFAULT: '#BFD3A4', deep: '#8FAE6A' },
        butter: '#F7E3A6',
        sky: '#BCD6EA',
        caramel: '#C98F5F',
      },
      fontFamily: {
        accent: ['"Bold Geagu"', 'Fraunces', 'Georgia', 'serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        soft: '0 24px 50px -24px rgba(74,44,33,.45)',
        lift: '0 30px 60px -25px rgba(74,44,33,.5)',
      },
    },
  },
  plugins: [],
};
