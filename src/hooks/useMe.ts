import {useQuery} from "@tanstack/react-query";
import type {IUser} from "../types";
import $api from "@/utils/axiosRequest.ts";

export const useMe = () => {
    const token = localStorage.getItem("access_token");
    const {data, isLoading} = useQuery({
        queryKey: ["me"],
        queryFn: async (): Promise<IUser> => {
            const res = await $api.get("/users/me/");
            return res.data;
        },
        enabled: !!token,
        staleTime: 60 * 1000,
    })

    const currentUser = data

    return {
        currentUser,
        isLoading
    }
}