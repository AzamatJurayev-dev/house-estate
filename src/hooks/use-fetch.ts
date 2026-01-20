import { useQuery, type QueryKey } from "@tanstack/react-query";
import $api from "@/utils/axiosRequest";

type UseFetchProps = {
    queryKey: QueryKey;
    endpoint: string;
    params?: Record<string, any>;
    enabled?: boolean;
};

export function useFetch<T>({
                                queryKey,
                                endpoint,
                                params,
                                enabled = true,
                            }: UseFetchProps) {
    return useQuery<T>({
        queryKey,
        enabled,
        queryFn: async (): Promise<T> => {
            const res = await $api.get<T>(endpoint, { params });
            return res.data;
        },
    });
}
