import {Layout, Menu} from "antd";
import {useLocation, useNavigate} from "react-router-dom";

const {Sider} = Layout;

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <Sider
            width={260}
            className="bg-sidebar "
        >
            <div className="h-16 flex items-center justify-center font-bold text-lg">
                ADMIN PANEL
            </div>
            <Menu
                mode="inline"
                selectedKeys={[location.pathname]}
                onClick={({key}) => navigate(key)}
                className="bg-transparent"
                items={[
                    {key: "/", label: "Dashboard"},
                    {key: "/objects", label: "Obyektlar"},
                    {key: "/blocks", label: "Bloklar"},
                    {key: "/apartments", label: "Uylar (Shaxmatka)"},
                    {key: "/clients", label: "Klientlar"},
                    {key: "/Contracts", label: "Shartnomalar"},
                    {key: "/Payments", label: "To‘lovlar"},
                    {key: "/settings", label: "Sozlamalar"},
                ]}
            />
        </Sider>
    );
};

export default Sidebar;
