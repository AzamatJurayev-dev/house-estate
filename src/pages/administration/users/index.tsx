import {AppTable} from "@/components/AppTable";
import {payments} from "@/mock";
import {useTranslation} from "react-i18next";
import {usePagination} from "@/hooks/use-pagination.ts";
import {getUsersColumns} from "@/pages/administration/users/components/columns.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Plus} from "lucide-react";
import {useNavigate} from "react-router-dom";
import {useFetch} from "@/hooks/use-fetch.ts";
import type {IResponse} from "@/types";
import type {IUsers} from "@/pages/administration/users/types";
import {useDelete} from "@/hooks/use-delete.ts";
import {ENDPOINTS} from "@/shared/constants/endpoints.ts";
import {QKEYS} from "@/shared/constants/query-keys.ts";
import Filters from "@/pages/administration/users/components/filters.tsx";

function Users() {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const {page, pageSize, onPageSizeChange, onPageChange} = usePagination()

    const {data, isLoading} = useFetch<IResponse<IUsers>>({endpoint: ENDPOINTS.USERS, queryKey: [QKEYS.USERS]})
    const {handleDelete} = useDelete(ENDPOINTS.USERS, QKEYS.USERS)

    return (
        <>
            <div className="flex items-center justify-between w-full mb-6">
                <h1 className={"text-2xl font-bold text-primary "}>
                    {t("user")}
                </h1>
                <Button variant="submit" size="lg" onClick={() => navigate("/users/create")}>
                    <Plus/> Добавить пользователя
                </Button>
            </div>
            <AppTable
                columns={getUsersColumns({navigate, handleDelete})}
                data={data?.results || []}
                loading={isLoading}
                filters={<Filters/>}
                title={t("requests_list")}
                scrollX={"max-content"}
                pagination={{
                    currentPage: page,
                    pageSize,
                    total: payments.length,
                    onPageChange,
                    onPageSizeChange,
                }}
            />
        </>
    )
        ;
}

export default Users;