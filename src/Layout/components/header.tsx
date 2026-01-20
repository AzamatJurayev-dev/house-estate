import {Separator} from "@/components/ui/separator";
import {SidebarTrigger, useSidebar} from "@/components/ui/sidebar";
import UserDropdown from "@/Layout/components/user-dropdown";
import {ModeToggle} from "@/components/AppModeToggle";
import LangSwitcher from "@/components/AppLangSwitcher";
import {Input} from "@/components/ui/input.tsx";

const LayoutHeader = () => {
    const {state} = useSidebar();
    const isCollapse = state === "collapsed";
    return (
        <header
            className="h-15 sticky top-0 bg-background border-b flex items-center px-4 justify-between z-20 min-w-0">
            <div className="flex items-center gap-2">
                {isCollapse && (
                    <div className="flex gap-2 items-center">
                        <SidebarTrigger className="-ml-1"/>
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-[orientation=vertical]:h-4"
                        />
                    </div>
                )}
                <Input placeholder={"Search ..."}/>
            </div>
            <div className="flex items-center space-x-6">
                <div className="flex items-center gap-3">
                    <ModeToggle/>
                    <LangSwitcher/>
                </div>
                <UserDropdown/>
            </div>
        </header>
    );
};

export default LayoutHeader;
