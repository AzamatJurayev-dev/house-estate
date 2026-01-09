// src/app/providers.tsx

import ThemeProvider from "./ThemeProvider.tsx";
import {useThemeStore} from "../../store/theme.store.ts";
import {useEffect} from "react";

const AppProviders = ({children}: { children: React.ReactNode }) => {
    const initTheme = useThemeStore((s) => s.init);

    useEffect(() => {
        initTheme();
    }, [initTheme]);

    return <ThemeProvider>{children}</ThemeProvider>;
};

export default AppProviders;
