/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F3EFE7',
        paper: '#FFFCF7',
        ink: '#171B19',
        slateink: '#48504B',
        muted: '#737A74',
        line: '#DCD5C7',
        blueprint: '#1F7C66',
        blueprintlight: '#E7F5EE',
        silver: '#B7BDBC',
        ochre: '#B37B4B',
      },
      fontFamily: {
        editorial: ['"Iowan Old Style"', '"Palatino Linotype"', 'Palatino', 'Georgia', '"Songti SC"', 'serif'],
        example: ['Inter', '"Helvetica Neue"', 'Arial', '"Segoe UI"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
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
