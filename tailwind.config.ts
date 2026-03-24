import type { Config } from "tailwindcss";

const config: Config = {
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
        batman: {
          black: "#0a0a0a",
          dark: "#1a1a1a",
          yellow: "#fde047",
          gray: "#2d2d2d"
        }
      },
    },
  },
  plugins: [],
};
export default config;
