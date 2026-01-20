import {SidebarInset, SidebarProvider} from "@/components/ui/sidebar";
import {AppSidebar} from "./components/app-sidebar";
import {Outlet, useLocation} from "react-router";
import LayoutHeader from "./components/header";

export default function Layout() {
    const location = useLocation();
    const {pathname} = location;

    return (
        <SidebarProvider>
            <AppSidebar/>
            <SidebarInset>
                <LayoutHeader/>
                <main
                    className={`flex-1 min-w-0 p-6 overflow-y-auto ${pathname.includes("/kogg/entry") ? "bg-[#F8FAFC] dark:bg-[#1E2035]" : "bg-[#F8FAFC] dark:bg-[#1E2035]"}`}
                >
                    <Outlet/>
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}
