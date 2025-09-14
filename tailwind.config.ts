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
        spectrum: {
          cyan: '#22d3ee',
          purple: '#a78bfa',
          pink: '#f472b6',
          blue: '#60a5fa',
          glow: '#7c3aed',
        },
      },
      boxShadow: {
        'spectrum-glow': '0 0 24px 4px rgba(124,58,237,0.25)',
        'spectrum-glow-strong': '0 0 48px 8px rgba(124,58,237,0.35)',
      },
      backgroundImage: {
        'spectrum-gradient': 'linear-gradient(90deg, #22d3ee, #a78bfa, #f472b6)',
        'spectrum-diagonal': 'linear-gradient(135deg, #22d3ee 0%, #a78bfa 50%, #f472b6 100%)',
      },
      maxWidth: {
        prose: '72ch',
      },
    },
  },
}

export default config
