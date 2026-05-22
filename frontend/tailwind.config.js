/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // brand apunta a las variables CSS del tema → cambia con el theme switcher.
        // Usamos rgb(... / <alpha-value>) para que las opacidades de Tailwind
        // (bg-brand-600/15, text-brand-300/80, etc.) funcionen correctamente.
        brand: {
          50: "rgb(var(--accent-light-rgb) / 0.10)",
          100: "rgb(var(--accent-light-rgb) / <alpha-value>)",
          200: "rgb(var(--accent-light-rgb) / <alpha-value>)",
          300: "rgb(var(--accent-light-rgb) / <alpha-value>)",
          400: "rgb(var(--accent-light-rgb) / <alpha-value>)",
          500: "rgb(var(--accent-rgb) / <alpha-value>)",
          600: "rgb(var(--accent-rgb) / <alpha-value>)",
          700: "rgb(var(--accent-rgb) / <alpha-value>)",
        },
        // ink solo se usa para acentos del tema dark; en paper se sobrescribe
        ink: {
          950: "#070815",
          900: "#0b0d1f",
          800: "#111426",
          700: "#1b1f36",
          600: "#262b48",
          500: "#3a4070",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "Menlo", "monospace"],
        display: ["Crimson Pro", "Times New Roman", "serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px var(--accent-ring)",
      },
    },
  },
  plugins: [],
};
