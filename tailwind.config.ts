import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 60px rgba(14, 165, 233, 0.18)',
      },
      backgroundImage: {
        'cyber-grid': 'radial-gradient(circle at top, rgba(56,189,248,0.16), transparent 22%), radial-gradient(circle at bottom right, rgba(14,165,233,0.1), transparent 24%)',
      },
    },
  },
  plugins: [],
};

export default config;
