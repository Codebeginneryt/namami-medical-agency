/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0a2744",
          mid: "#143a5c",
          deep: "#071b30",
          logo: "#002d58",
        },
        accent: {
          DEFAULT: "#1e88e5",
          soft: "#e3f1fc",
        },
        ink: "#122033",
        muted: "#5a6b7d",
        line: "#d7e3ef",
        soft: "#eef4f9",
        wash: "#f6f9fc",
        mint: "#1f7a6c",
        whatsapp: "#25d366",
      },
      fontFamily: {
        sans: ["var(--font-source)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1180px",
      },
      boxShadow: {
        soft: "0 8px 24px rgba(10, 39, 68, 0.07)",
        card: "0 18px 50px rgba(10, 39, 68, 0.1)",
        hero: "0 24px 60px rgba(20, 70, 120, 0.14)",
        btn: "0 4px 12px rgba(10, 39, 68, 0.16)",
        float: "0 14px 32px rgba(37, 211, 102, 0.4)",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        dropIn: {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        loaderSpin: {
          to: { transform: "rotate(360deg)" },
        },
        loaderPulse: {
          "0%, 100%": { transform: "scale(0.85)", opacity: "0.45" },
          "50%": { transform: "scale(1.15)", opacity: "1" },
        },
        loaderBar: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        marquee: "marquee 35s linear infinite",
        "drop-in": "dropIn 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
        "loader-spin": "loaderSpin 0.75s linear infinite",
        "loader-pulse": "loaderPulse 1.4s ease-in-out infinite",
        "loader-bar": "loaderBar 1.1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
