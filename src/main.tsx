// src/main.tsx
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import AppProviders from "./shared/providers";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <AppProviders>
        <App />
    </AppProviders>
);
