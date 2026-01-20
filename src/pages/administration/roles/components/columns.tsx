import type {ColumnDef} from "@tanstack/react-table";
import type {IRoles} from "@/pages/administration/roles/types";
import {Button} from "@/components/ui/button.tsx";
import {Trash2Icon} from "lucide-react";
import PencilIcon from "@/shared/icons/pencil-icon.tsx";


interface IProps {
    navigate: (val: string) => void;
    handleDelete: (id: number) => void;
}

export const getRolesColumns = ({navigate, handleDelete}: IProps): ColumnDef<IRoles>[] => [
    {
        accessorKey: "",
        header: "№",
        cell: ({row}) => {
            return row.index + 1
        }
    },
    {
        accessorKey: "name",
        header: "Название роли",
        cell: ({row}) => {
            return (
                <span>
                    {row.getValue("name")}
        </span>
            );
        },
    },
    {
        id: "actions",
        header: "Действия",
        cell: ({row}) => {
            const {id} = row.original;

            return (
                <div className="flex items-center gap-[10px]">
                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() => handleDelete(id)}
                    >
                        <Trash2Icon/>
                    </Button>

                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() => navigate(`/users/edit/${id}`)}
                    >
                        <PencilIcon/>
                    </Button>
                </div>
            );
        },
    }
];

