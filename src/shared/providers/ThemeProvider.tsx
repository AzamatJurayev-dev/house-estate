import {ConfigProvider} from "antd";
import type {ReactNode} from "react";

const ThemeProvider = ({children}: { children: ReactNode }) => {
    return (
        <ConfigProvider
            theme={{
                token: {
                    colorPrimary: "var(--primary)",
                    colorBgBase: "var(--background)",
                    colorBgContainer: "var(--background)",
                    colorTextBase: "var(--primary)",
                    colorTextHeading: "var(--foreground)",
                    colorTextDescription: "var(--primary)",
                    borderRadius: 10,
                    colorBorder: "var(--border)",
                    colorBorderBg: "var(--border)",
                    colorBorderSecondary: "var(--border)",
                    colorBgElevated: "var(--card)",
                },
                components: {
                    Layout: {
                        siderBg: "var(--background)",
                        headerBg: "var(--background)",
                        bodyBg: "var(--content-bg)",
                    },
                    Menu: {
                        itemSelectedBg: "var(--menu-active-bg)",
                        itemSelectedColor: "var(--menu-active-text)",
                        itemHoverBg: "var(--menu-hover-bg)",

                    },
                    Table: {
                        headerBg: "var(--card)",
                        headerColor: "var(--foreground)",
                        headerSplitColor: "var(--border)",
                        rowHoverBg: "var(--table-hover)",
                        rowSelectedBg: "var(--table-selected)",
                        rowSelectedHoverBg: "var(--table-selected-hover)",
                        borderColor: "var(--border)",

                        /* === TEXT === */
                        colorText: "var(--foreground)",
                        colorTextSecondary: "var(--muted-foreground)",
                    },
                },
            }}
        >
            {children}
        </ConfigProvider>
    );
};

export default ThemeProvider;
