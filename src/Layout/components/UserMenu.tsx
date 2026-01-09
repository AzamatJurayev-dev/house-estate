// src/layout/Header/UserMenu.tsx
import {Avatar, Dropdown, type MenuProps} from "antd";
import {UserOutlined, LogoutOutlined} from "@ant-design/icons";

const items: MenuProps["items"] = [
    {
        key: "logout",
        icon: <LogoutOutlined/>,
        label: "Chiqish",
    },
];

const UserMenu = () => {
    return (
        <Dropdown menu={{items}} placement="bottomRight">
            <Avatar icon={<UserOutlined/>} style={{cursor: "pointer"}}/>
        </Dropdown>
    );
};

export default UserMenu;
