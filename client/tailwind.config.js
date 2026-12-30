/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#064E3B',
          brand: '#006837',
          forest: '#052E16',
          fresh: '#16A34A',
          bright: '#22C55E',
          mint: '#DCFCE7',
          mist: '#F0FDF4',
        },
        accent: {
          yellow: '#FACC15',
          gold: '#EAB308',
          lemon: '#FFE100',
        },
        surface: {
          white: '#FFFFFF',
          pearl: '#F8FAF9',
          glass: 'rgba(255, 255, 255, 0.78)',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        '3d': '0 24px 48px -12px rgba(6, 78, 59, 0.18), 0 8px 20px -8px rgba(0, 0, 0, 0.08)',
        '3d-hover': '0 32px 64px -12px rgba(6, 78, 59, 0.28), 0 12px 24px -8px rgba(22, 163, 74, 0.16)',
        'gold-glow': '0 10px 30px -5px rgba(250, 204, 21, 0.55)',
        'emerald-glow': '0 14px 36px -8px rgba(0, 104, 55, 0.42)',
        'card-soft': '0 10px 30px -10px rgba(6, 78, 59, 0.12), inset 0 1px 0 rgba(255,255,255,0.9)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-medium': 'floatMedium 4.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.6s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'marquee': 'marquee 28s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        floatMedium: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-9px) rotate(-2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.06)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
