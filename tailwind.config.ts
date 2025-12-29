import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#050505", // Deep background
          dark: "#121212",  // Secondary background (cards)
          green: "#39ff14", // Neon Green
          white: "#f5f5f5", // Text
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)'], // Setup fonts in layout.tsx
        playfair: ['var(--font-playfair)'], // Playfair Display for headers
      },
    },
  },
  plugins: [],
};
export default config;