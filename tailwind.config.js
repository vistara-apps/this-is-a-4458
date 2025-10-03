/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        text: 'hsl(210, 40%, 98%)',
        glass: 'hsla(217, 33%, 17%, 0.7)',
        accent: 'hsl(47, 100%, 63%)',
        border: 'hsl(217, 33%, 25%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(217, 33%, 17%)',
        warning: 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(217, 20%, 65%)',
        'primary-hover': 'hsl(142, 76%, 30%)',
        'surface-hover': 'hsl(217, 33%, 22%)',
      },
      borderRadius: {
        'card': '20px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(222, 47%, 6%, 0.4)',
        'glow': '0 0 24px hsla(142, 76%, 36%, 0.4)',
        'card-hover': '0 8px 32px hsla(222, 47%, 6%, 0.6)',
      },
      animation: {
        'pulse-danger': 'pulse-danger 2s infinite',
      },
      keyframes: {
        'pulse-danger': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}