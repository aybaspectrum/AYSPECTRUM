import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    // dynamic neon / gradient helpers
    'border-border',
    'bg-gradient-radial',
    'from-cyan-400','via-purple-500','to-pink-500'
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { "2xl": "1400px" }
    },
    extend: {
      fontFamily: {
        sans: ["InterVariable", "Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "InterVariable", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Monaco", "monospace"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        success: "hsl(var(--success,140 70% 45%))",
        warning: "hsl(var(--warning,40 95% 55%))",
        info: "hsl(var(--info,200 90% 55%))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)"
      },
      boxShadow: {
        'neon-cyan': '0 0 8px hsl(var(--spectrum-cyan) / 0.6), 0 0 16px hsl(var(--spectrum-cyan) / 0.4)',
        'neon-purple': '0 0 8px hsl(var(--spectrum-purple) / 0.6), 0 0 16px hsl(var(--spectrum-purple) / 0.4)',
        'glass': '0 8px 32px 0 rgba(0,0,0,0.55), 0 0 0 1px hsl(var(--spectrum-cyan) / 0.15)'
      },
      backdropBlur: {
        xs: '2px'
      },
      keyframes: {
        "grid-move": {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-60px)' }
        },
        "pulse-soft": {
          '0%,100%': { opacity: '1' },
            '50%': { opacity: '.85' }
        },
        "scan": {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        },
        "holo": {
          '0%': { filter: 'hue-rotate(0deg)' },
          '100%': { filter: 'hue-rotate(360deg)' }
        }
      },
      animation: {
        'grid-move': 'grid-move 18s linear infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'scan-vertical': 'scan 3s linear infinite',
        'holo-spin': 'holo 12s linear infinite'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at center, hsl(var(--spectrum-cyan) / .25), transparent 70%)',
        'gradient-conic': 'conic-gradient(from 0deg, hsl(var(--spectrum-cyan)), hsl(var(--spectrum-purple)), hsl(var(--spectrum-pink)), hsl(var(--spectrum-cyan)))'
      },
      transitionTimingFunction: {
        'expo': 'cubic-bezier(.16,1,.3,1)'
      },
      perspective: {
        '1000': '1000px'
      }
    },
  },
  plugins: [
    // Utility plugin for border-border (fix @apply unknown issue) & advanced neon helpers
    plugin(function({ addUtilities, theme }) {
      addUtilities({
        '.border-border': { borderColor: theme('colors.border') },
        '.ds-glow-cyan': {
          boxShadow: theme('boxShadow.neon-cyan')
        },
        '.ds-glow-purple': {
          boxShadow: theme('boxShadow.neon-purple')
        },
        '.holo': {
          background: 'linear-gradient(120deg, hsl(var(--spectrum-cyan) / .3), hsl(var(--spectrum-purple) / .3), hsl(var(--spectrum-pink) / .3))',
          backdropFilter: 'blur(12px)',
          position: 'relative'
        },
        '.holo::after': {
          content: '""',
          position: 'absolute',
          inset: '0',
          background: 'linear-gradient(90deg, hsl(var(--spectrum-cyan) / .15), transparent, hsl(var(--spectrum-pink) / .15))',
          mixBlendMode: 'overlay',
          pointerEvents: 'none'
        },
        '.scan-line': {
          position: 'relative',
          overflow: 'hidden'
        },
        '.scan-line::before': {
          content: '""',
          position: 'absolute',
            left: '0',
            right: '0',
            top: '0',
            height: '40%',
            background: 'linear-gradient(to bottom, hsl(var(--spectrum-cyan) / 0.25), transparent)',
            animation: 'scan 4s linear infinite'
        }
      })
    })
  ],
};

export default config;