import {cn} from "@/lib/utils";
import {Input} from "../ui/input";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "../ui/pagination";

import type {PaginationProps} from "./types";
import AppSelect, {type Option} from "@/components/AppSelect";
import type {SingleValue} from "react-select";

const selectOptions: Option[] = [
    {label: "10", value: 10},
    {label: "20", value: 20},
    {label: "30", value: 30},
]

const AppPagination = ({
                           currentPage,
                           pageSize,
                           total,
                           onPageChange,
                           onPageSizeChange,
                           showOnPageSizeChange,
                           showQuickJumper = true,
                           position = "between",
                       }: PaginationProps) => {

    const totalPages = Math.ceil(total / pageSize);
    const activePage = Number(currentPage)

    const createPages = () => {
        const pages: (number | "...")[] = [];

        if (totalPages <= 7) {
            return Array.from({length: totalPages}, (_, i) => i + 1);
        }

        pages.push(1);

        if (activePage > 4) {
            pages.push("...");
        }

        const start = Math.max(2, activePage - 1);
        const end = Math.min(totalPages - 1, activePage + 1);

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        if (activePage < totalPages - 3) {
            pages.push("...");
        }

        pages.push(totalPages);

        return pages;
    };

    const pages = createPages();

    const handlePageSizeChange = (option: SingleValue<Option>) => {
        if (!option) return;
        onPageSizeChange(Number(option.value));
    };

    return (
        <div
            className={cn(
                "flex items-center gap-4 p-5",
                position === "center" && "justify-center",
                position === "left" && "justify-start",
                position === "right" && "justify-end",
                position === "between" && "justify-between"
            )}
        >
            {showOnPageSizeChange && (
                <AppSelect
                    options={selectOptions}
                    size="sm"
                    onChange={handlePageSizeChange}
                    value={{
                        label: pageSize.toString(),
                        value: pageSize,
                    }}
                />
            )}
            <div className="flex items-center gap-2 ">
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious
                                onClick={() => activePage > 1 && onPageChange(activePage - 1)}
                            />
                        </PaginationItem>

                        {pages.map((p, idx) =>
                            p === "..." ? (
                                <PaginationItem key={`dots-${idx}`}>...</PaginationItem>
                            ) : (
                                <PaginationItem key={p}>
                                    <PaginationLink
                                        className="rounded-full"
                                        isActive={p === activePage}
                                        onClick={() => onPageChange(p)}
                                    >
                                        {p}
                                    </PaginationLink>
                                </PaginationItem>
                            )
                        )}

                        <PaginationItem>
                            <PaginationNext
                                onClick={() =>
                                    activePage < totalPages && onPageChange(activePage + 1)
                                }
                            />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
                {showQuickJumper && (
                    <Input
                        className="w-[90px] xl:h-9"
                        type="number"
                        min={1}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                const page = Number((e.target as HTMLInputElement).value);
                                if (page >= 1 && page <= totalPages) {
                                    onPageChange(page);
                                }
                            }
                        }}
                    />
                )}
            </div>
        </div>
    );
};

export default AppPagination;
