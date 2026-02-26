/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          bg: "#FFF4E6",
          darkBg: "#FFFFFF",
          cyan: "#2563EB",
          purple: "#7C3AED",
          gold: "#F59E0B",
          crimson: "#EF4444",
          emerald: "#10B981",
          electric: "#22C55E",
          secondary: "#FFF7ED",
          glass: "rgba(255,255,255,0.95)",
          border: "rgba(37,99,235,0.35)",
          accent: "#F97316",
          lightGray: "#F3F4F6",
        },
      },
      fontFamily: {
        sans: ["Fredoka", "system-ui", "sans-serif"],
        display: ["Bangers", "Fredoka", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 6px 18px rgba(37, 99, 235, 0.2)",
        glowStrong: "0 10px 28px rgba(37, 99, 235, 0.28)",
        glowPurple: "0 6px 18px rgba(124, 58, 237, 0.18)",
        glowGold: "0 6px 18px rgba(245, 158, 11, 0.2)",
        panel: "6px 6px 0 rgba(15, 23, 42, 0.12), 0 8px 20px rgba(15, 23, 42, 0.08)",
        panelHover: "8px 8px 0 rgba(15, 23, 42, 0.16), 0 12px 28px rgba(15, 23, 42, 0.12)",
        card: "4px 4px 0 rgba(15, 23, 42, 0.12)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        pulseSoft: "pulseSoft 2.2s ease-in-out infinite",
        floatSlow: "floatSlow 6s ease-in-out infinite",
        shimmer: "shimmer 2s ease-in-out infinite",
        slideUp: "slideUp 0.5s ease-out",
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
