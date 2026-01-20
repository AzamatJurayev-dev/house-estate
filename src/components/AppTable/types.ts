import type {ColumnDef} from "@tanstack/react-table";
import type {PaginationProps} from "@/components/AppPagination/types.ts";

export interface AppTableProps<T> {
    columns: ColumnDef<T>[];
    data: T[];
    pagination?: boolean | PaginationProps;
    defaultPageSize?: number;
    rowClassName?: string;
    className?: string;
    headerClassName?: string;
    loading?: boolean;
    scrollX?: "max-content" | number;
    rowClick?: (row: T) => void;
    filters?: React.ReactNode
    title?: React.ReactNode
}