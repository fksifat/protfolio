/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        paper: '#F8FAFC',
        primary: '#2563EB',
        secondary: '#06B6D4',
        accent: '#8B5CF6',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 50px rgba(37, 99, 235, 0.18)',
      },
    },
  },
  plugins: [],
};
