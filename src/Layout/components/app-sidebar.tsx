
import * as React from "react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
    SidebarTrigger,
    useSidebar,
} from "@/components/ui/sidebar";
import {NavMain} from "./nav-main";
import {useTranslation} from "react-i18next";
import {getMenuItems} from "./menu-items";

export function AppSidebar({...props}: React.ComponentProps<typeof Sidebar>) {
    const {t} = useTranslation();

    const {state} = useSidebar();

    const isCollapse = state === "expanded";


    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <div className="flex items-center justify-between w-full">
                    <div className="text-xl font-bold flex items-center gap-4">
                        <div className={isCollapse ? "size-10" : " size-8"}>
                            <img src="/logo.png" alt="Logo"/>
                        </div>
                        {isCollapse && (
                            <span className="text-primary text-base font-semibold">
                Davlat xavfsizlik  xizmati
              </span>
                        )}
                    </div>
                    {isCollapse && <SidebarTrigger/>}
                </div>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={getMenuItems({t})}/>
            </SidebarContent>
            <SidebarFooter></SidebarFooter>
            <SidebarRail/>
        </Sidebar>
    );
}
