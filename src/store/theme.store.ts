import { create } from "zustand";

const STORAGE_KEY = "theme"; // "dark" | "light"

type ThemeState = {
    dark: boolean;
    toggle: () => void;
    init: () => void;
};

export const useThemeStore = create<ThemeState>((set, get) => ({
    dark: false,

    // 🔁 toggle qilish
    toggle: () => {
        const next = !get().dark;

        if (next) {
            document.documentElement.classList.add("dark");
            localStorage.setItem(STORAGE_KEY, "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem(STORAGE_KEY, "light");
        }

        set({ dark: next });
    },

    // 🚀 app ochilganda chaqiriladi
    init: () => {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved === "dark") {
            document.documentElement.classList.add("dark");
            set({ dark: true });
        } else {
            document.documentElement.classList.remove("dark");
            set({ dark: false });
        }
    },
}));
