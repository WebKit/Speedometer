/** @type {import('tailwindcss').Config} */
export default {
    // Light DOM markup comes from the in-page server's templates; shadow roots
    // are styled by each component's own `css`.
    content: ["./index.html", "./src/server/**/*.js", "./src/shared/**/*.js"],
    theme: {
        extend: {
            colors: {
                canvas: "var(--color-canvas)",
                surface: "var(--color-surface)",
                "surface-hover": "var(--color-surface-hover)",
                "surface-alt": "var(--color-surface-alt)",
                tone1: "var(--color-tone-1)",
                tone2: "var(--color-tone-2)",
                tone3: "var(--color-tone-3)",
                divider: "var(--color-divider)",
                brand: "var(--color-brand)",
                "brand-soft": "var(--color-brand-soft)",
                link: "var(--color-link)",
                upvote: "var(--color-upvote)",
                downvote: "var(--color-downvote)",
            },
            spacing: {
                "2xs": "2px",
                xs: "4px",
                sm: "8px",
                md: "12px",
                lg: "16px",
                xl: "24px",
            },
            fontSize: {
                10: ["10px", "12px"],
                12: ["12px", "16px"],
                14: ["14px", "20px"],
                16: ["16px", "24px"],
                18: ["18px", "24px"],
                20: ["20px", "28px"],
                24: ["24px", "32px"],
            },
            fontFamily: {
                sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
                mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
            },
            screens: {
                xs: "600px",
                l: "1000px",
                xl: "1200px",
            },
        },
    },
    plugins: [],
};
