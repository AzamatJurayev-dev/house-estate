import {
    LayoutDashboard,
    MessageSquare,
    BookOpen,
    FileCheck,
    Users,
    FileText,
    Calendar,
    Settings,
} from "lucide-react";


interface IProps {
    t: any;
    locale: string;
}

export const getMenuItems = ({t}: IProps) => [
    {
        title: t("dashboard"),
        path: `/`,
        icon: <LayoutDashboard className="w-5 h-5"/>,
    },

    {
        title: t("education"),
        icon: <BookOpen className="w-5 h-5"/>,
        children: [
            {
                title: t("courses"),
                path: `/courses`,
            },
            {
                title: t("lessons"),
                path: `/lessons`,
            },
            {
                title: t("groups"),
                path: `/groups`,
            },
        ],
    },

    {
        title: t("assessment"),
        icon: <FileCheck className="w-5 h-5"/>,
        children: [
            {
                title: t("exams"),
                path: `/exams`,
            },
            {
                title: t("tests"),
                path: `/tests`,
            },
        ],
    },

    {
        title: t("users_management"),
        icon: <Users className="w-5 h-5"/>,
        children: [
            {
                title: t("students"),
                path: `/students`,
            },
            {
                title: t("teachers"),
                path: `/teachers`,
            },
            {
                title: t("users"),
                path: `/users`,
            },
        ],
    },

    {
        title: t("chat"),
        path: `/chat`,
        icon: <MessageSquare className="w-5 h-5"/>,
    },

    {
        title: t("schedule"),
        path: `/schedule`,
        icon: <Calendar className="w-5 h-5"/>,
    },

    {
        title: t("reports"),
        path: `/reports`,
        icon: <FileText className="w-5 h-5"/>,
    },

    {
        title: t("settings"),
        path: `/settings`,
        icon: <Settings className="w-5 h-5"/>,
    },
];
