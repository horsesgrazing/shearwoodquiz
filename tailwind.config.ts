import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1400px" } },
    extend: {
      fontFamily: { 
        display: ["Bricolage Grotesque", "sans-serif"], 
        sans: ["Manrope", "sans-serif"] 
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        correct: "hsl(var(--correct))",
        incorrect: "hsl(var(--incorrect))",
        gold: "hsl(var(--gold))",
        "on-solid": "hsl(var(--on-solid))",
        silver: "hsl(var(--silver))",
        bronze: "hsl(var(--bronze))",
        easter: {
          purple: "hsl(var(--easter-purple))",
          green: "hsl(var(--easter-green))",
          yellow: "hsl(var(--easter-yellow))",
          pink: "hsl(var(--easter-pink))",
          blue: "hsl(var(--easter-blue))",
          cream: "hsl(var(--easter-cream))",
          dark: "hsl(var(--easter-dark))",
        },
        pastel: {
          green: "hsl(var(--pastel-green))",
          purple: "hsl(var(--pastel-purple))",
          pink: "hsl(var(--pastel-pink))",
        },
      },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)", xl: "1.5rem", "2xl": "2rem" },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: { "accordion-down": "accordion-down 0.2s ease-out", "accordion-up": "accordion-up 0.2s ease-out" },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;