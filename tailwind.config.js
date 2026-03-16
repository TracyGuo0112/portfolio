/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 粉色系 - 荷花
        'pink-glow': '#F472B6',
        'pink-soft': '#FBCFE8',
        'pink-deep': '#BE185D',
        // 绿色系 - 墨绿水面
        'green-glow': '#4ADE80',
        'green-soft': '#BBF7D0',
        'green-deep': '#166534',
        'green-sage': '#9BC4BC',
        // 冰蓝色系 - MetaSight 星云
        'blue-glow': '#67E8F9',
        'blue-deep': '#0891B2',
        // 暗黑背景
        'dark-bg': '#070711',
        'dark-surface': '#0d0d1a',
        'dark-card': '#111827',
        'dark-border': '#1f2937',
      },
      backgroundImage: {
        'gradient-pink-green': 'linear-gradient(135deg, #F472B6 0%, #4ADE80 100%)',
        'gradient-green-pink': 'linear-gradient(135deg, #4ADE80 0%, #F472B6 100%)',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}
