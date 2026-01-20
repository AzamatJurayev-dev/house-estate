import {useQueryState} from "nuqs";

export const usePagination = () => {
    const [page, setPage] = useQueryState("page", {
        defaultValue: 1,
        parse: Number,
        serialize: String,
    });

    const [pageSize, setPageSize] = useQueryState("page_size", {
        defaultValue: 10,
        parse: Number,
        serialize: String,
    });

    const onPageChange = (p: number) => {
        setPage(p);
    };

    const onPageSizeChange = (size: number) => {
        setPageSize(size);
        setPage(1);
    };

    return {
        page,
        pageSize,
        onPageChange,
        onPageSizeChange,
    };
};
