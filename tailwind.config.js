import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "rgb(var(--color-primary) / <alpha-value>)",
          50: "#F0F9FF",
          100: "#E0F2FE",
          200: "#BAE6FD",
          300: "#7DD3FC",
          400: "#38BDF8",
          500: "#0F4C81",
          600: "#0C3D68",
          700: "#092E4F",
        },
        highlight: {
          DEFAULT: "rgb(var(--color-highlight) / <alpha-value>)",
          light: "#E5A93C",
          dark: "#F59E0B",
        },
        dark: {
          DEFAULT: "rgb(var(--color-bg) / <alpha-value>)",
          950: "rgb(var(--color-bg) / <alpha-value>)",
          900: "rgb(var(--color-bg-subtle) / <alpha-value>)",
          800: "rgb(var(--color-bg) / <alpha-value>)",
          700: "rgb(var(--color-surface) / <alpha-value>)",
          600: "rgb(var(--color-surface-elevated) / <alpha-value>)",
          500: "rgb(var(--color-border) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
          elevated: "rgb(var(--color-surface-elevated) / <alpha-value>)",
          border: "rgb(var(--color-border) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--color-ink) / <alpha-value>)",
          muted: "rgb(var(--color-ink-muted) / <alpha-value>)",
          onPrimary: "rgb(var(--color-on-primary) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans Kannada"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Anek Kannada"', '"Inter"', '"Noto Sans Kannada"', "ui-sans-serif", "system-ui", "sans-serif"],
        kannada: ['"Noto Sans Kannada"', '"Inter"', "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgb(var(--color-primary) / 0.28), 0 10px 32px -8px rgb(var(--color-primary) / 0.35)",
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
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
            "--tw-prose-body": "rgb(var(--color-ink-muted))",
            "--tw-prose-headings": "rgb(var(--color-ink))",
            "--tw-prose-lead": "rgb(var(--color-ink-muted))",
            "--tw-prose-links": "rgb(var(--color-primary))",
            "--tw-prose-bold": "rgb(var(--color-ink))",
            "--tw-prose-counters": "rgb(var(--color-primary))",
            "--tw-prose-bullets": "rgb(var(--color-primary))",
            "--tw-prose-hr": "rgb(var(--color-border))",
            "--tw-prose-quotes": "rgb(var(--color-ink))",
            "--tw-prose-quote-borders": "rgb(var(--color-highlight))",
            "--tw-prose-captions": "rgb(var(--color-ink-muted))",
            "--tw-prose-code": "rgb(var(--color-primary))",
            "--tw-prose-pre-code": "#E2E8F0",
            "--tw-prose-pre-bg": "#0B0F19",
            "--tw-prose-th-borders": "rgb(var(--color-border))",
            "--tw-prose-td-borders": "rgb(var(--color-border) / 0.6)",
            lineHeight: "1.75",
            a: {
              textDecoration: "none",
              borderBottom: "1px solid rgb(var(--color-primary) / 0.45)",
              "&:hover": { borderBottomColor: "rgb(var(--color-primary))" },
            },
            code: {
              backgroundColor: "rgb(var(--color-primary) / 0.12)",
              padding: "0.15em 0.4em",
              borderRadius: "0.375rem",
              fontWeight: "500",
            },
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            pre: {
              border: "1px solid #1E293B",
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
