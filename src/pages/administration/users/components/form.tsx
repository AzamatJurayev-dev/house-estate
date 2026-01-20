import {AppCard} from "@/components/AppCard";
import FormInput from "@/components/FormInput";
import {FormProvider, useForm} from "react-hook-form";
import FormCheckbox from "@/components/FormCheckbox";
import {zodResolver} from "@hookform/resolvers/zod";
import {type UserFormType, usersSchema} from "@/pages/administration/users/schema";
import {usePost} from "@/hooks/use-post.ts";
import {Button} from "@/components/ui/button.tsx";
import {FormDateRangePicker} from "@/components/FormDateRangePicker";
import {FormAsyncSelect} from "@/components/FormAsyncSelect";
import {useParams} from "react-router-dom";
import {useEffect} from "react";
import {useFetch} from "@/hooks/use-fetch.ts";
import {QKEYS} from "@/shared/constants/query-keys.ts";
import type {IUsers} from "@/pages/administration/users/types";
import {usePut} from "@/hooks/use-put.ts";
import {ENDPOINTS} from "@/shared/constants/endpoints.ts";
import FormSwitch from "@/components/FormSwitch";

function UserForm() {
    const {id} = useParams();

    const form = useForm({
        resolver: zodResolver(usersSchema),
        defaultValues: {
            first_name: "",
            last_name: "",
            middle_name: "",
            is_active: true,
            can_change_password: true,
            password1: "",
            password2: "",
            begin_date: undefined,
            end_date: undefined,
            role_id:undefined,
        },
    });

    const {handleSubmit, reset} = form
    const {data: user} = useFetch<IUsers>({endpoint: `/users/${id}/`, queryKey: [QKEYS.USER], enabled: !!id})

    const {mutate, isPending} = usePost<unknown, UserFormType>(ENDPOINTS.USERS)
    const updateUser = usePut<unknown, UserFormType>(id!, ENDPOINTS.USERS)

    useEffect(() => {
        if (id) {
            reset(user)
        } else (
            reset({})
        )
    }, [id, reset, user])

    const onSubmit = (data: UserFormType) => {
        const payload: UserFormType = {
            ...data,
            begin_date: data.begin_date,
            end_date: data.end_date,
        };
        if (id) {
            updateUser.mutate(payload)
        } else {
            mutate(payload)
        }
    };

    return (
        <FormProvider {...form}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-6">
                    <AppCard title={"Личные данные"}>
                        <div className="grid grid-cols-4 gap-4">
                            <FormInput name={"last_name"} label={"Фамилия"} placeholder={"Фамилия"} required/>
                            <FormInput name={"first_name"} label={"Имя"} placeholder={"Имя"} required/>
                            <FormInput name={"middle_name"} label={"Отчество"} placeholder={"Отчество"} required/>
                            <FormAsyncSelect url={ENDPOINTS.ROLES} name={"role_id"} label={"Роль пользователя"}
                                             placeholder={"Роль пользователя"}
                                             required/>
                        </div>
                    </AppCard>
                    <AppCard title={"Доступы"}>
                        <div className="flex flex-col gap-4">
                            <div className="grid grid-cols-4 gap-4">
                                <FormInput name={"username"} label={"Логин"} placeholder={"Логин"} required/>
                                <FormInput name={"password1"} label={"Пароль"} placeholder={"Пароль"} required/>
                                <FormInput name={"password2"} label={"Подтвердите пароль"}
                                           placeholder={"Подтвердите пароль"}
                                           required/>
                                <FormDateRangePicker beginName={"begin_date"} endName={"end_date"}
                                                     label={"Срок действия"}
                                                     required/>
                            </div>
                            <FormCheckbox name={"can_change_password"} label={"Инспектор может изменить свой пароль"}/>
                            <hr/>
                            <div className="flex items-center justify-between bg-[#F8F8FA] rounded-xl p-3">
                                <span className="text-base font-semibold text-primary">Активный пользователь</span>
                                <FormSwitch name={"is_active"}/>
                            </div>
                        </div>
                    </AppCard>
                    <Button className="w-fit self-end-safe" type="submit" color="primary" variant="submit" size="lg"
                            disabled={isPending}>
                        Save
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
}

export default UserForm;