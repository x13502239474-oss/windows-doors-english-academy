/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F7F5F1',
        paper: '#FFFFFF',
        ink: '#1B1F1E',
        slateink: '#4A524F',
        muted: '#797F7B',
        line: '#D8D5CD',
        blueprint: '#1B4B7A',
        blueprintlight: '#E8EFF5',
        silver: '#AEB6B9',
        ochre: '#A97B43',
      },
      fontFamily: {
        editorial: ['Georgia', '"Times New Roman"', '"Songti SC"', '"SimSun"', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
        mono: ['"SFMono-Regular"', 'Consolas', '"Liberation Mono"', 'monospace'],
      },
      letterSpacing: {
        widelabel: '0.18em',
      },
      keyframes: {
        fadeup: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        drawline: {
          '0%': { strokeDashoffset: '1200' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        fadeup: 'fadeup .5s ease-out both',
        drawline: 'drawline 2.2s ease-out both',
      },
    },
  },
  plugins: [],
};
