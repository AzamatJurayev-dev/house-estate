import {useMutation, useQueryClient} from "@tanstack/react-query";
import $api from "@/utils/axiosRequest.ts";


export const usePut = <
    TData = unknown,
    TVariables = unknown
>(
    id: number | string,
    endpoint: string,
    options?: {
        onSuccess?: (data: TData) => void;
        onError?: (error: unknown) => void;
        invalidateQueries?: string[];
    }
) => {
    const queryClient = useQueryClient();

    return useMutation<TData, unknown, TVariables>({
        mutationFn: async (payload) => {
            const res = await $api.put<TData>(`${endpoint}${id}`, payload);
            return res.data;
        },
        onSuccess: (data) => {
            options?.invalidateQueries?.forEach((key) => {
                queryClient.invalidateQueries({queryKey: [key]});
            });
            options?.onSuccess?.(data);
        },
        onError: options?.onError,
    });
};
