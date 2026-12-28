import type { Config } from "tailwindcss";

// Tokens live in src/index.css and mirror the app's v2 kit (allocat-design/styles.css).
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
        // the allocat wordmark
        brand: ['"Bricolage Grotesque"', "var(--font-sans)"],
      },
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover) / <alpha-value>)",
          foreground: "hsl(var(--popover-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
        },
        brand: "hsl(var(--brand) / <alpha-value>)",
        link: "hsl(var(--link) / <alpha-value>)",
        positive: "hsl(var(--positive) / <alpha-value>)",
        warning: "hsl(var(--warning) / <alpha-value>)",
        gold: "hsl(var(--gold) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",

        // raw (carry their own alpha)
        "muted-foreground": "var(--muted-foreground)",
        soft: "var(--text-soft)",
        border: "var(--border)",
        separator: "var(--separator)",
        input: "var(--input)",
        muted: "var(--muted)",
        "fill-strong": "var(--fill-strong)",
        "brand-tint": "var(--brand-tint)",
      },
      borderRadius: {
        card: "var(--r-card)",
        list: "var(--r-list)",
        control: "var(--r-control)",
        tile: "var(--r-tile)",
        sheet: "var(--r-sheet)",
        pill: "999px",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      transitionTimingFunction: {
        spring: "var(--ease-spring)",
        "ios-out": "var(--ease-out)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.25s var(--ease-out)",
        "accordion-up": "accordion-up 0.2s var(--ease-out)",
      },
    },
  },
} satisfies Config;
