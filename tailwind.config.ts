import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAFAF8",
        "background-alt": "#FCFCFB",
        accent: "#3730E0",
        "text-primary": "#1A1A1A",
        "text-secondary": "#6B6B6B",
        border: "#E8E8E6",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.5rem", // 24px on mobile
          md: "2rem", // 32px on desktop
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-bricolage)", "sans-serif"],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      }
    },
  },
  plugins: [],
};

export default config;
