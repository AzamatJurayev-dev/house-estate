import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {QueryClientProvider, QueryClient} from "@tanstack/react-query";
import {BrowserRouter} from "react-router-dom";
import {ThemeProvider} from "@/shared/provider/theme-provider.tsx";
import {I18nextProvider} from "react-i18next";
import i18n from "@/i18n.ts";
import {NuqsAdapter} from "nuqs/adapters/react";

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <I18nextProvider i18n={i18n} defaultNS={"common"}>
            <NuqsAdapter fullPageNavigationOnShallowFalseUpdates>
                <QueryClientProvider client={queryClient}>
                    <BrowserRouter>
                        <App/>
                    </BrowserRouter>
                </QueryClientProvider>
            </NuqsAdapter>
        </I18nextProvider>
    </ThemeProvider>
)
