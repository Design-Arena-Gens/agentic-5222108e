import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f8ff',
          100: '#e0f0ff',
          200: '#b9ddff',
          300: '#8bc4ff',
          400: '#57a3ff',
          500: '#2d7dff',
          600: '#1f5fe6',
          700: '#1a4bb3',
          800: '#173f8c',
          900: '#132f66'
        }
      }
    }
  },
  plugins: [],
}
export default config
