import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
        raised: "hsl(var(--raised))",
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
        flow: {
          income: "hsl(var(--flow-income))",
          expense: "hsl(var(--flow-expense))",
          investment: "hsl(var(--flow-investment))",
        },
        rule: "hsl(var(--rule))",
        cat: {
          "1": "hsl(var(--cat-1))",
          "2": "hsl(var(--cat-2))",
          "3": "hsl(var(--cat-3))",
          "4": "hsl(var(--cat-4))",
          "5": "hsl(var(--cat-5))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      fontSize: {
        caption: ["var(--text-caption)", { lineHeight: "1.25rem" }],
        body: ["var(--text-body)", { lineHeight: "1.5rem" }],
        lead: ["var(--text-lead)", { lineHeight: "1.45" }],
        title: ["var(--text-title)", { lineHeight: "1.2" }],
        stat: ["var(--text-stat)", { lineHeight: "1.1" }],
        display: ["var(--text-display)", { lineHeight: "1.05" }],
        figure: ["var(--text-figure)", { lineHeight: "1" }],
      },
      borderRadius: {
        none: "0px",
        sm: "var(--radius-sm)",
        DEFAULT: "var(--radius)",
        md: "var(--radius)",
        lg: "var(--radius-button)",
        xl: "var(--radius-panel)",
      },
      borderWidth: {
        hair: "var(--rule-thin)",
      },
      transitionDuration: {
        quick: "var(--dur-quick)",
        base: "var(--dur-base)",
        grow: "var(--dur-grow)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("tailwindcss-animate")],
};
export default config;
