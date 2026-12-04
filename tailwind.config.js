/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#102B46', royal: '#2457A6', gold: '#E8B64A',
        mist: '#F5F7FA', softblue: '#EAF2FA', ink: '#172B3A',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Poppins', 'sans-serif'],
        body: ['"DM Sans"', 'Inter', 'sans-serif'],
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideDown: { from: { opacity: 0, transform: 'translateY(-8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        progress: { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
      },
      animation: {
        fadeIn: 'fadeIn .5s ease-out both',
        slideDown: 'slideDown .25s ease-out both',
        progress: 'progress 5s linear both',
      },
    },
  },
  plugins: [],
}
