import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        deep: 'var(--bg-deep)',
        raised: 'var(--bg-raised)',
        violet: 'var(--violet)',
        red: 'var(--red)',
        primary: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        faint: 'var(--text-faint)',
        hairline: 'var(--hairline)',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sharp: '2px',
      },
      letterSpacing: {
        kicker: '0.3125rem',
        label: '0.1875rem',
        nav: '0.1875rem',
      },
    },
  },
  plugins: [],
}

export default config
