import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#2563eb',
        'accent-light': '#dbeafe',
        surface: '#fafafa',
        border: '#e2e8f0',
        muted: '#64748b',
      },
    },
  },
  plugins: [],
}
export default config
