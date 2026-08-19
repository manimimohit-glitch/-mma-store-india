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
        combat: {
          950: '#060608',
          900: '#0b0b0f',
          850: '#111117',
          800: '#171720',
          700: '#23232f',
          600: '#323242',
          500: '#4b4b60',
          400: '#717188',
          300: '#9e9eb4',
          200: '#c7c7d7',
          100: '#e5e5f0',
        },
        red: {
          combat: '#ff2036',
          neon: '#ff3b4e',
          dark: '#b91322',
        },
        gold: {
          champ: '#f59e0b',
          metallic: '#fbbf24',
          shine: '#fde047',
        },
        cyan: {
          neon: '#00f2fe',
          electric: '#4facfe',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Cabinet Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'carbon-mesh': 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
      },
      boxShadow: {
        'neon-red': '0 0 25px -5px rgba(255, 32, 54, 0.5)',
        'neon-gold': '0 0 25px -5px rgba(245, 158, 11, 0.4)',
        'neon-cyan': '0 0 25px -5px rgba(0, 242, 254, 0.4)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-line': 'glowLine 3s linear infinite',
      },
      keyframes: {
        glowLine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
