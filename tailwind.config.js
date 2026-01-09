export default {
    important: '#root',
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            borderRadius: {
                lg: "var(--radius)",
            },
            colors: {
                bg: "var(--background)",
                fg: "var(--foreground)",
                card: "var(--card)",
                sidebar: "var(--sidebar)",
                border: "var(--border)",
                accent: "var(--accent)",
                primary: "var(--primary)",
            },
        },
    },
    plugins: [],
};
