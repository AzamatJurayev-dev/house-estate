// src/layout/AdminLayout.tsx
import {Layout} from "antd";
import {Outlet} from "react-router-dom";
import Sidebar from "./components/Sidebar.tsx";
import AppHeader from "./components/Header.tsx";

const {Content} = Layout;

const AdminLayout = () => {
    return (
        <Layout className="h-screen">
            <Sidebar/>
            <Layout>
                <AppHeader/>
                <Content className="bg-content-bg p-6 overflow-y-auto">
                    <Outlet/>
                </Content>
            </Layout>
        </Layout>
    );
};

export default AdminLayout;
