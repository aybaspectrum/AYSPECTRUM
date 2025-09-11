import plugin from "tailwindcss/plugin";

const config = {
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
    'from-cyan-400','via-purple-500','to-pink-500',
    // Aceternity UI safelist
    'animate-shimmer',
    'animate-move',
    'animate-spotlight',
    'animate-aurora',
    'bg-shimmer',
    'backdrop-blur-sm',
    'backdrop-blur-md',
    'backdrop-blur-lg',
    'scale-103',
    'scale-105'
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
        },
        // Aceternity UI animations
        "shimmer": {
          from: {
            "backgroundPosition": "0 0"
          },
          to: {
            "backgroundPosition": "-200% 0"
          }
        },
        "move": {
          "0%": { transform: "translateX(-200px)" },
          "100%": { transform: "translateX(200px)" }
        },
        "moveHorizontal": {
          "0%": { transform: "translateX(-50%) translateY(-10px)" },
          "100%": { transform: "translateX(50%) translateY(10px)" }
        },
        "moveInCircle": {
          "0%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(180deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        "moveVertical": {
          "0%": { transform: "translateY(-50%)" },
          "50%": { transform: "translateY(50%)" },
          "100%": { transform: "translateY(-50%)" }
        },
        "scroll": {
          to: {
            transform: "translate(calc(-50% - 0.5rem))"
          }
        },
        "spotlight": {
          "0%": {
            opacity: "0",
            transform: "translate(-72%, -62%) scale(0.5)"
          },
          "100%": {
            opacity: "1",
            transform: "translate(-50%,-40%) scale(1)"
          }
        },
        "meteor": {
          "0%": { transform: "rotate(215deg) translateX(0)", opacity: "1" },
          "70%": { opacity: "1" },
          "100%": {
            transform: "rotate(215deg) translateX(-500px)",
            opacity: "0"
          }
        },
        "aurora": {
          from: {
            backgroundPosition: "50% 50%, 50% 50%"
          },
          to: {
            backgroundPosition: "350% 50%, 350% 50%"
          }
        }
      },
      animation: {
        'grid-move': 'grid-move 18s linear infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'scan-vertical': 'scan 3s linear infinite',
        'holo-spin': 'holo 12s linear infinite',
        // Aceternity UI animations
        "shimmer": "shimmer 2s linear infinite",
        "move": "move 5s linear infinite",
        "moveHorizontal": "moveHorizontal 40s ease infinite",
        "moveInCircle": "moveInCircle 20s reverse infinite",
        "moveVertical": "moveVertical 30s ease infinite",
        "scroll": "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
        "spotlight": "spotlight 2s ease .75s 1 forwards",
        "meteor-effect": "meteor 5s linear infinite",
        "aurora": "aurora 60s linear infinite"
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at center, hsl(var(--spectrum-cyan) / .25), transparent 70%)',
        'gradient-conic': 'conic-gradient(from 0deg, hsl(var(--spectrum-cyan)), hsl(var(--spectrum-purple)), hsl(var(--spectrum-pink)), hsl(var(--spectrum-cyan)))',
        // Aceternity UI gradients
        "shimmer": "linear-gradient(110deg, transparent 40%, rgba(255,255,255,0.5) 50%, transparent 60%)",
        "aurora": "repeating-linear-gradient(100deg, var(--blue-500) 0%, var(--blue-700) 7%, var(--transparent) 10%, var(--transparent) 12%, var(--blue-500) 16%)"
      },
      transitionTimingFunction: {
        'expo': 'cubic-bezier(.16,1,.3,1)'
      },
      perspective: {
        '1000': '1000px'
      },
      // Aceternity UI specific utilities
      backdropFilter: {
        'blur-xs': 'blur(2px)',
        'blur-sm': 'blur(4px)',
        'blur-base': 'blur(8px)',
        'blur-md': 'blur(12px)',
        'blur-lg': 'blur(16px)',
        'blur-xl': 'blur(24px)',
        'blur-2xl': 'blur(40px)',
        'blur-3xl': 'blur(64px)'
      },
      scale: {
        '103': '1.03',
        '105': '1.05'
      },
      transitionProperty: {
        'width': 'width',
        'height': 'height',
        'spacing': 'margin, padding'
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