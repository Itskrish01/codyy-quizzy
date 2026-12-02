/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#083344", soft: "#164e66", muted: "#2c5c68" },
        mint: { DEFAULT: "#b9fbf1", deep: "#c3fdfa" },
        pop: "#0fd8df",
        good: "#22c55e",
        bad: "#ef4444",
      },
      fontFamily: {
        sans: ['"Poppins"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        block: "6px 6px 0 0 #083344",
        "block-sm": "3px 3px 0 0 #083344",
        "block-lg": "10px 10px 0 0 #083344",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
