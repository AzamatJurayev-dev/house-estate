import {useMutation, useQueryClient} from "@tanstack/react-query";
import {showAlert} from "@/components/AppAlert";
import {useTranslation} from "react-i18next";
import $api from "@/utils/axiosRequest.ts";

export const useDelete = (endpoint: string, qKey: string) => {
    const queryClient = useQueryClient();
    const {t} = useTranslation();

    const deleteMutation = useMutation({
        mutationFn: async (id: number | string) => {
            await $api.delete(`${endpoint}${id}/`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [qKey],
            });
        },
    });

    const handleDelete = (id: number) => {
        showAlert({
            title: t("confirm_deletion"),
            description: t("will_not_be_repeated"),
            type: "confirm",
            confirmText: t("yes_continue"),
            cancelText: t("cancel"),
            onConfirm: () => {
                deleteMutation.mutate(id);
            },
        });
    };

    return {
        handleDelete,
        isLoading: deleteMutation.isPending,
    };
};
