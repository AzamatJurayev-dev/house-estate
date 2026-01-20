import {FormProvider, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Form} from "@/components/ui/form";
import FormInput from "@/components/FormInput";
import {loginSchema, type LoginSchemaType} from "./validation-schema";
import {Button} from "@/components/ui/button";
import EyeShowIcon from "@/shared/icons/show-eye-icon";
import {useTranslation} from "react-i18next";
import {useState} from "react";
import {useMutation} from "@tanstack/react-query";
import {userLogin} from "@/pages/login/api";
import {Navigate} from "react-router-dom";
import {useMe} from "@/hooks/useMe.ts";

export default function LoginPage() {
    const [show, setShow] = useState(false);
    const {t} = useTranslation()
    const form = useForm<LoginSchemaType>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });
    const mutation = useMutation({
        mutationFn: userLogin,
        onSuccess: (data: any) => {
            localStorage.setItem("access_token", data.access_token);
        }
    })
    const onSubmit = (data: LoginSchemaType) => {
        mutation.mutate(data);
    };
    const toggleShow = () => {
        setShow(!show);
    };

    const {currentUser} = useMe()

    if (currentUser) {
        return <Navigate to={"/users"} replace={true}/>
    }

    return (
        <div className="flex items-center justify-center h-screen w-full bg-[#3F416B]">
            <div
                className="w-[600px] inline-flex py-[100px] justify-center items-center gap-[36px] rounded-[16px] border border-[#3F416B] bg-[rgba(30,41,59,0.60)] backdrop-blur-[2.5px]">
                <div className="flex flex-col justify-center items-center gap-6 w-[370px]">
                    {/*<img src="/auth_logo.png" alt="Auth Logo"/>*/}
                    <h2 className="text-white text-[28px]">{t('welcome')}</h2>
                    <FormProvider {...form}>
                        <Form {...form}>
                            <form
                                onSubmit={form.handleSubmit(onSubmit)}
                                className="space-y-4 w-full"
                            >
                                <FormInput
                                    name="username"
                                    label={t('login')}
                                    placeholder={t('enter_login')}
                                    variant="dark"
                                    showErrorMessage
                                />
                                <FormInput
                                    name="password"
                                    type={show ? "text" : "password"}
                                    placeholder={t('enter_password')}
                                    showErrorMessage
                                    label={
                                        <div className="flex items-center justify-between w-full">
                                            <p className="text-white text-[14px]">{t('password')}</p>
                                        </div>
                                    }
                                    variant="dark"
                                    prefix={
                                        <Button
                                            type="button"
                                            onClick={() => toggleShow()}
                                        >
                                            <EyeShowIcon/>
                                        </Button>
                                    }
                                />
                                <Button
                                    type="submit"
                                    variant="default"
                                    className="flex justify-center items-center font-semibold text-[15px] flex-1 rounded-lg bg-[#2563EB] disabled:bg-[#6B7280] text-white p-3 w-full cursor-pointer"
                                >
                                    {t('login_account')}
                                </Button>
                            </form>
                        </Form>
                    </FormProvider>
                </div>
            </div>
        </div>
    );
}
