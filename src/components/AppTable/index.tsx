import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
    type ColumnFiltersState,
    type SortingState,
    type VisibilityState,
} from "@tanstack/react-table";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {useState} from "react";
import AppPagination from "@/components/AppPagination";
import OrderIcon from "@/shared/icons/order-icon.tsx";
import {cn} from "@/lib/utils.ts";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useTranslation} from "react-i18next";
import FilterIcon from "@/shared/icons/filter-icon.tsx";
import type {AppTableProps} from "@/components/AppTable/types.ts";
import {Spinner} from "@/components/ui/spinner.tsx";

export type Payment = {
    id: number;
    amount: number;
    status: "pending" | "processing" | "success" | "failed";
    email: string;
};


export function AppTable<T extends object>({
                                               data,
                                               loading,
                                               scrollX,
                                               columns,
                                               pagination = false,
                                               defaultPageSize = 10,
                                               filters,
                                               title
                                           }: AppTableProps<T>) {

    const {t} = useTranslation();
    const isControlled = typeof pagination === "object";
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = useState({});
    const [localPage, setLocalPage] = useState(1);
    const [localPageSize, setLocalPageSize] = useState(defaultPageSize);

    const currentPage = isControlled
        ? pagination.currentPage
        : localPage;

    const pageSize = isControlled
        ? pagination.pageSize
        : localPageSize;

    const total = isControlled
        ? pagination.total
        : data.length;

    const tableStyle =
        scrollX === "max-content"
            ? {minWidth: "max-content"}
            : typeof scrollX === "number"
                ? {minWidth: scrollX}
                : {width: "100%"};


    const table = useReactTable({
        data,
        columns,
        pageCount: Math.ceil(total / pageSize),
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            pagination: {
                pageIndex: currentPage - 1,
                pageSize,
            },
        },
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        onPaginationChange: (updater) => {
            if (!isControlled) {
                const next =
                    typeof updater === "function"
                        ? updater({
                            pageIndex: localPage - 1,
                            pageSize: localPageSize,
                        })
                        : updater;

                setLocalPage(next.pageIndex + 1);
                setLocalPageSize(next.pageSize);
            }
        },
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        manualPagination: true,
    });

    return (
        <div className="w-full bg-background rounded-2xl">
            <div className="p-5">
                <h3 className="text-xl font-medium text-primary">
                    {title}
                </h3>
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-3 w-full border-t">
                {filters}
                <div className="self-end-safe">
                    <DropdownMenu>
                        <DropdownMenuTrigger className="h-12" asChild>
                            <Button variant="outline" className="flex items-center gap-2 bg-[#F8F8FA]">
                                <FilterIcon/>
                                <p className="text-primary font-medium text-sm">
                                    {t("columns")}
                                </p>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            {table
                                .getAllColumns()
                                .filter((column) => column.getCanHide())
                                .map((column) => {
                                    return (
                                        <DropdownMenuCheckboxItem
                                            key={column.id}
                                            className="capitalize"
                                            checked={column.getIsVisible()}
                                            onCheckedChange={(value) =>
                                                column.toggleVisibility(!!value)
                                            }
                                        >
                                            {column.id}
                                        </DropdownMenuCheckboxItem>
                                    )
                                })}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
            <div className="w-full overflow-x-auto max-w-[calc(100wv-800px)]">
                {loading ? (
                        <div className="flex items-center justify-center h-64 w-full"><Spinner className="size-6"/></div>) :
                    <Table
                        style={tableStyle}
                        className={cn(
                            "border-y",
                            scrollX === "max-content" ? "table-auto" : "table-fixed"
                        )}
                    >
                        <TableHeader>
                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => (
                                        <TableHead
                                            onClick={header.column.getToggleSortingHandler()}
                                            className={cn(
                                                "cursor-pointer select-none pl-5 h-12 text-secondary",
                                                !header.column.getCanSort() && "cursor-default"
                                            )}
                                        >
                                            <div className="flex items-center justify-between gap-1">
                                                {flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                                {header.column.getCanSort() && (
                                                    <OrderIcon
                                                        direction={
                                                            header.column.getIsSorted() === "asc"
                                                                ? "asc"
                                                                : header.column.getIsSorted() === "desc"
                                                                    ? "desc"
                                                                    : null
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </TableHead>
                                    ))}
                                </TableRow>
                            ))}
                        </TableHeader>

                        <TableBody>
                            {table.getRowModel().rows.length ? (
                                table.getRowModel().rows.map((row) => (
                                    <TableRow key={row.id}>
                                        {row.getVisibleCells().map((cell) => (
                                            <TableCell key={cell.id} className="pl-5 h-[54px] ">
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={columns.length} className="h-24 text-center">
                                        No results
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>}

            </div>

            {pagination && (
                <AppPagination
                    currentPage={currentPage}
                    pageSize={pageSize}
                    total={total}
                    showOnPageSizeChange
                    onPageChange={(page) => {
                        if (isControlled) {
                            pagination.onPageChange(page);
                        } else {
                            setLocalPage(page);
                        }
                    }}
                    onPageSizeChange={(size) => {
                        if (isControlled) {
                            pagination.onPageSizeChange(size);
                        } else {
                            setLocalPageSize(size);
                            setLocalPage(1);
                        }
                    }}
                />
            )}
        </div>
    );
}
