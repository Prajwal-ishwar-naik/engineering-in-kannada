import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#00F0FF",
          50: "#ECFEFF",
          100: "#CFFAFE",
          200: "#A5F3FC",
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#00F0FF",
          600: "#00C4D6",
          700: "#0891B2",
        },
        secondary: {
          DEFAULT: "#7000FF",
          400: "#9333EA",
          500: "#7000FF",
          600: "#5800CC",
        },
        highlight: {
          DEFAULT: "#7000FF",
          cyan: "#00F0FF",
          violet: "#7000FF",
        },
        dark: {
          DEFAULT: "#050508",
          950: "#050508",
          900: "#090A10",
          800: "#050508",
          700: "#0F111A",
          600: "#161926",
          500: "#1F2437",
        },
        surface: {
          DEFAULT: "rgba(15, 17, 26, 0.75)",
          elevated: "rgba(22, 25, 38, 0.85)",
          border: "rgba(255, 255, 255, 0.08)",
        },
        ink: {
          DEFAULT: "#FFFFFF",
          muted: "#A1A1AA",
          onPrimary: "#050508",
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans Kannada"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Anek Kannada"', '"Inter"', '"Noto Sans Kannada"', "ui-sans-serif", "system-ui", "sans-serif"],
        kannada: ['"Noto Sans Kannada"', '"Inter"', "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(0, 240, 255, 0.35), 0 10px 36px -6px rgba(0, 240, 255, 0.35), 0 0 24px -8px rgba(112, 0, 255, 0.4)",
        card: "0 1px 0 0 rgba(255, 255, 255, 0.06) inset, 0 24px 48px -24px rgba(0, 0, 0, 0.9)",
        "card-hover": "0 0 0 1px rgba(0, 240, 255, 0.3), 0 20px 44px -16px rgba(0, 240, 255, 0.18), 0 10px 28px -12px rgba(112, 0, 255, 0.28)",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        shimmer: { "100%": { transform: "translateX(100%)" } },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out both",
        "fade-up": "fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both",
        "scale-in": "scale-in 0.2s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 1.6s infinite",
        float: "float 6s ease-in-out infinite",
      },
      typography: () => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": "#A1A1AA",
            "--tw-prose-headings": "#FFFFFF",
            "--tw-prose-lead": "#D4D4D8",
            "--tw-prose-links": "#00F0FF",
            "--tw-prose-bold": "#FFFFFF",
            "--tw-prose-counters": "#00F0FF",
            "--tw-prose-bullets": "#00F0FF",
            "--tw-prose-hr": "rgba(255, 255, 255, 0.1)",
            "--tw-prose-quotes": "#F4F4F5",
            "--tw-prose-quote-borders": "#7000FF",
            "--tw-prose-captions": "#A1A1AA",
            "--tw-prose-code": "#00F0FF",
            "--tw-prose-pre-code": "#E4E4E7",
            "--tw-prose-pre-bg": "#090A10",
            "--tw-prose-th-borders": "rgba(255, 255, 255, 0.15)",
            "--tw-prose-td-borders": "rgba(255, 255, 255, 0.08)",
            lineHeight: "1.75",
            a: {
              textDecoration: "none",
              borderBottom: "1px solid rgba(0, 240, 255, 0.45)",
              "&:hover": { borderBottomColor: "#00F0FF" },
            },
            code: {
              backgroundColor: "rgba(0, 240, 255, 0.1)",
              padding: "0.15em 0.4em",
              borderRadius: "0.375rem",
              fontWeight: "500",
            },
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            pre: {
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "0.875rem",
            },
            "pre code": { backgroundColor: "transparent", padding: "0" },
          },
        },
      }),
    },
  },
  plugins: [typography],
};
