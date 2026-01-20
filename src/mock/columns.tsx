import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import type {Payment} from "@/components/AppTable";

export const columns: ColumnDef<Payment>[] = [
    {
        accessorKey: "id",
        header: "ID",
        cell: ({ row }) => (
            <span className="font-medium">{row.getValue("id")}</span>
        ),
    },
    {
        accessorKey: "email",
        header: "Email",
        cell: ({ row }) => row.getValue("email"),
    },
    {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => {
            const amount = row.getValue<number>("amount");
            return (
                <span>
          {amount.toLocaleString("ru-RU")} сум
        </span>
            );
        },
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.getValue<Payment["status"]>("status");

            const variantMap: Record<Payment["status"], "default" | "secondary" | "destructive"> = {
                pending: "secondary",
                processing: "secondary",
                success: "default",
                failed: "destructive",
            };

            return (
                <Badge variant={variantMap[status]}>
                    {status}
                </Badge>
            );
        },
    },
];
