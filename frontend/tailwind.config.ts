import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        muted: "var(--muted)",
        border: "var(--border)",
        primary: {
          DEFAULT: "#00E5FF",
          foreground: "#050816",
        },
        secondary: {
          DEFAULT: "#7B61FF",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#00FFA3",
          foreground: "#050816",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 229, 255, 0.25)",
        "glow-accent": "0 0 40px rgba(0, 255, 163, 0.2)",
        "glow-secondary": "0 0 40px rgba(123, 97, 255, 0.25)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.35)",
        neu: "8px 8px 24px rgba(0, 0, 0, 0.45), -8px -8px 24px rgba(255, 255, 255, 0.03)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to right, rgba(0,229,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,229,255,0.06) 1px, transparent 1px)",
        "hero-radial":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,229,255,0.18), transparent), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(123,97,255,0.12), transparent)",
      },
      animation: {
        "gradient-x": "gradient-x 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
