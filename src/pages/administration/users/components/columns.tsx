import {Badge} from "@/components/ui/badge.tsx";
import type {ColumnDef} from "@tanstack/react-table";
import type {IUsers} from "@/pages/administration/users/types";
import {Button} from "@/components/ui/button.tsx";
import PencilIcon from "@/shared/icons/pencil-icon.tsx";
import {Trash2Icon} from "lucide-react";

interface IProps {
    navigate: (val: string) => void;
    handleDelete: (id: number) => void;
}

export const getUsersColumns = ({navigate, handleDelete}: IProps): ColumnDef<IUsers>[] => [
    {
        accessorKey: "",
        header: "№",
        cell: ({row}) => {
            return row.index + 1
        }
    },
    {
        accessorKey: "full_name",
        header: "ФИО",
        cell: ({row}) => (
            <span className="font-medium">{row.getValue("full_name") || "-"}</span>
        ),
    },
    {
        accessorKey: "role",
        header: "Роль пользователя",
        cell: ({row}) => row.getValue("role") || "-",
    },
    {
        accessorKey: "username",
        header: "Логин",
        cell: ({row}) => {
            return (
                <span>
                    {row.getValue("username")}
                </span>
            );
        },
    },
    {
        accessorKey: "begin_date",
        header: "Срок действия",
        cell: ({row}) =>
            <span>
                {row.getValue("begin_date")} / {row.getValue("end_date")}
            </span>,
    },
    {
        accessorKey: "is_active",
        header: "Статус",
        cell: ({row}) => {
            const status = row.getValue("is_active");
            return (
                <Badge variant={status ? "lightGreen" : "secondary"}>
                    {status ? "Активный пользователь" : "Неактивный пользователь"}
                </Badge>
            );
        },
    },
    {
        id: "actions",
        header: "Действия",
        cell: ({ row }) => {
            const { id } = row.original;

            return (
                <div className="flex items-center gap-[10px]">
                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() => handleDelete(id)}
                    >
                        <Trash2Icon />
                    </Button>

                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() => navigate(`/users/edit/${id}`)}
                    >
                        <PencilIcon />
                    </Button>
                </div>
            );
        },
    }

];

