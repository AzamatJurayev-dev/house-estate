import {AppTable} from "@/components/AppTable";
import {payments} from "@/mock";
import {useTranslation} from "react-i18next";
import {usePagination} from "@/hooks/use-pagination.ts";
import {Button} from "@/components/ui/button.tsx";
import {Plus} from "lucide-react";
import {useNavigate} from "react-router-dom";
import {useFetch} from "@/hooks/use-fetch.ts";
import type {IResponse} from "@/types";
import type {IRoles} from "@/pages/administration/roles/types";
import {getRolesColumns} from "@/pages/administration/roles/components/columns.tsx";
import {useDelete} from "@/hooks/use-delete.ts";
import {ENDPOINTS} from "@/shared/constants/endpoints.ts";
import {QKEYS} from "@/shared/constants/query-keys.ts";
import Filters from "@/pages/administration/roles/components/filters.tsx";

function Roles() {
    const {t} = useTranslation();
    const navigate = useNavigate()
    const {page, pageSize, onPageSizeChange, onPageChange} = usePagination()

    const {data, isLoading} = useFetch<IResponse<IRoles>>({endpoint: ENDPOINTS.ROLES, queryKey: [QKEYS.ROLES]})

    const {handleDelete} = useDelete(ENDPOINTS.ROLES, QKEYS.ROLES)

    return (
        <>
            <div className="flex items-center justify-between w-full mb-6">
                <h1 className={"text-2xl font-bold text-primary "}>
                    {t("roles")}
                </h1>
                <Button size="lg" variant="submit" onClick={() => navigate("/roles/create")}>
                    <Plus/> Добавить пользователя
                </Button>
            </div>
            <AppTable
                columns={getRolesColumns({navigate, handleDelete})}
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

export default Roles;