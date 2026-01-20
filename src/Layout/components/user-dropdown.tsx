import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {useQueryClient} from "@tanstack/react-query";
import ArrowDown from "@/shared/icons/arrow-down.tsx";
import {useNavigate} from "react-router-dom";

const UserDropdown = () => {
    const queryClient = useQueryClient()
    const navigate = useNavigate()
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div className="flex items-center">
                    <img
                        src="/user_placeholder.png"
                        alt="User Avatar"
                        className="w-11 h-11 mr-2 rounded-lg"
                    />
                    <span>
                </span>
                    <ArrowDown className="w-2.5 h-2.5 ml-2"/>
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => {
                    navigate("/login")
                    localStorage.removeItem("access_token")
                    queryClient.clear()
                }}>Выйти</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default UserDropdown;