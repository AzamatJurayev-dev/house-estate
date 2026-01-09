// src/layout/Header/Header.tsx
import {Layout, Space} from "antd";
import DarkModeToggle from "./DarkModeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import UserMenu from "./UserMenu";

const {Header} = Layout;

const AppHeader = () => {
    return (
        <Header className="bg-bg flex justify-end px-6">
            <Space>
                <LanguageSwitcher/>
                <DarkModeToggle/>
                <UserMenu/>
            </Space>
        </Header>

    );
};

export default AppHeader;
