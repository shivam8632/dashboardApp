module.exports = {
  darkMode: 'class',
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        "primary-hover": "var(--color-primary-hover)",
        accent: "var(--color-accent)",
        base: "var(--color-bg)",
        secondary: "var(--color-bg-secondary)",
        border: "var(--color-border)",
        text: "var(--color-text)",
      },
    },
  },
  plugins: [],
}
