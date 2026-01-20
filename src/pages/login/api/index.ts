import $api from "@/utils/axiosRequest";
import type { LoginSchemaType } from "../validation-schema";

export const userLogin = async (data: LoginSchemaType) => {
  const response = await $api.post("/auth/login/", data);
  return response.data;
};

export const getUserData = async (): Promise<UserData> => {
  const res = await $api.get("/users/me/");
  return res.data;
};

export interface UserData {
  data: {
    id: number;
    user_type: string;
    username: string;
    first_name: string;
    last_name: string;
    middle_name: string;
    email: string;
    phone: string;
    permissions: string[];
  };
}
