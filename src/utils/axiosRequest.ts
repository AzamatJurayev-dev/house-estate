import axios, {type AxiosError, type AxiosRequestConfig} from "axios";
import i18next from "i18next";
import {extractErrorMessage} from "@/utils/extractErrorMessage";
import {toast} from "sonner";

let isRefreshing = false;
const baseURL = import.meta.env.VITE_BASE_URL;


const redirectToLogin = () => {
    if (window.location.pathname !== "/login") {
        window.location.replace("/login");
    }
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('checkPointId')
    localStorage.removeItem('direction')
};

const $api = axios.create({
    baseURL,
    timeout: 10000,
});

$api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers["Accept-Language"] = i18next.language || "ru";

    return config;
});


$api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as AxiosRequestConfig & {
            _retry?: boolean;
        };
        if (error.response?.status !== 401) {
            const errText = extractErrorMessage(error.response?.data)
            toast.error(errText)

        }
        if (error.response?.status === 401 && !originalRequest._retry) {
            const refreshToken = localStorage.getItem("refresh_token");
            if (!refreshToken) {
                redirectToLogin()
                return Promise.reject(error);
            }

            if (isRefreshing) {
                redirectToLogin()
                return Promise.reject(error);
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const {data} = await axios.post<any>(
                    `${baseURL}/auth/refresh/`,
                    {'refresh': refreshToken},
                );

                const newAccessToken = data?.data.access_token;
                const newRefreshToken = data?.data.refresh_token;
                localStorage.setItem("access_token", newAccessToken);
                if (newRefreshToken) {
                    localStorage.setItem("refresh_token", newRefreshToken);
                }

                if (originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                }

                return $api(originalRequest);
            } catch (err) {
                redirectToLogin()
                return Promise.reject(err);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default $api;
