import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        serif: ["Lora", ...defaultTheme.fontFamily.serif],
      },
      colors: {
        luminary: {
          orange: '#FF6B35',
          gold: '#F7931E',
          yellow: '#FDC830',
          cream: '#FFF8DC',
        }
      }
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
