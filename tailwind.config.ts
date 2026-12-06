import type { Config } from 'tailwindcss';

/** Same scale names and steps as the AuraLab app (tailwind.config.js there), so a class means the same thing in both. */
const steps = Array.from({ length: 12 }, (_, i) => i + 1);
const scale = (name: string) =>
  Object.fromEntries(steps.map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gray: scale('gray'),
        accent: { ...scale('accent'), contrast: 'rgb(var(--accent-contrast) / <alpha-value>)' },
        green: scale('green'),
        amber: scale('amber'),
        red: scale('red'),
        navy: { DEFAULT: 'rgb(var(--navy) / <alpha-value>)', 2: '#1e293b' },
        surface: 'rgb(var(--surface) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'var(--font-sans)', 'sans-serif'],
      },
      borderRadius: { sm: '8px', md: '12px', lg: '16px', xl: '20px', '2xl': '28px' },
      maxWidth: { page: '1160px' },
    },
  },
  plugins: [],
};

export default config;
