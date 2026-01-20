import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {useTranslation} from "react-i18next";
import {useQueryClient} from "@tanstack/react-query";
import ArrowDown from "@/shared/icons/arrow-down.tsx";

const languages = [
    {label: "РУ", value: "ru"},
    {label: "UZ", value: "uz"},
    {label: "EN", value: "en"},
];

const LangSwitcher = () => {
    const { i18n } = useTranslation();
    const currentLang = i18n.language;
    const queryClient = useQueryClient();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center p-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#1E293B]">
                {languages.find(lang => lang.value === currentLang)?.label ?? "UZ"}
                <ArrowDown className="w-2.5 h-2.5 ml-2" />
            </DropdownMenuTrigger>

            <DropdownMenuContent>
                {languages.map(lang =>
                    currentLang === lang.value ? null : (
                        <DropdownMenuItem
                            key={lang.value}
                            onClick={() => {
                                i18n.changeLanguage(lang.value).then(() => {
                                    queryClient.invalidateQueries();
                                });
                            }}
                        >
                            {lang.label}
                        </DropdownMenuItem>
                    )
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};


export default LangSwitcher;
