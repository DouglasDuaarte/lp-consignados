import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          dark: "#0f1c2e",
          darker: "#0a1320",
          yellow: "#f2c94c",
          yellowHover: "#e5b83b",
          green: "#25d366",
          greenHover: "#1ebc5a",
        },
      },
    },
  },
  plugins: [forms],
};
export default config;
