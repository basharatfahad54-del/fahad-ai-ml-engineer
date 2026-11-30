/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#080B12",
        bg2: "#0E1420",
        card: "#131B2A",
        border: "rgba(91, 140, 255, 0.25)",
        primary: "#5B8CFF",
        violet: "#9366FF",
        cyan: "#55D6FF",
        accent: "#F4F7FF",
        muted: "#9BA8BF",
      },
      fontFamily: {
        sans: ["Inter Variable", "Inter", "system-ui", "sans-serif"],
        display: [
          "Space Grotesk Variable",
          "Space Grotesk",
          "system-ui",
          "sans-serif",
        ],
        mono: ["JetBrains Mono Variable", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 80px -36px rgba(91, 140, 255, 0.85)",
      },
    },
  },
  plugins: [],
}
