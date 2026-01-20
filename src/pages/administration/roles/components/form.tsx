import {AppCard} from "@/components/AppCard";
import FormInput from "@/components/FormInput";
import {FormProvider, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {usePost} from "@/hooks/use-post.ts";
import {Button} from "@/components/ui/button.tsx";
import {PermissionsTree} from "@/pages/administration/roles/components/permessions.tsx";
import {useFetch} from "@/hooks/use-fetch.ts";
import type {PermissionNode} from "@/pages/administration/roles/types";
import type {IResponse} from "@/types";
import {roleSchema, type RolesFormType} from "@/pages/administration/roles/schema";
import {languages} from "@/shared/constants/langs.ts";
import {toast} from "sonner";

function RolesForm() {
    const form = useForm({
        resolver: zodResolver(roleSchema),
        defaultValues: {
            permission_ids: [],
            translations: languages.map((lang) => ({
                language_code: lang.value,
                name: "",
            })),
        },
    });
    const {handleSubmit} = form

    const {data: tree} = useFetch<IResponse<PermissionNode>>({endpoint: "/permissions/", queryKey: ["permissions"]});

    const {mutate, isPending} = usePost<unknown, RolesFormType>("/roles/")

    const onSubmit = (data: RolesFormType) => {
        if (data.permission_ids.length === 0) {
            toast.info('Выберите формы и действия для роли!')
            return
        }
        const payload: RolesFormType = {
            ...data,
        };
        mutate(payload);
    };

    return (
        <FormProvider {...form}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-6">
                    <AppCard title={"Название роли"}>
                        <div className="grid grid-cols-3 gap-4">
                            {languages.map((lang, index) => (
                                <FormInput
                                    key={lang.value}
                                    name={`translations.${index}.name`}
                                    label={`Название роли (${lang.label.toUpperCase()})`}
                                    placeholder={`Название роли (${lang.label.toUpperCase()})`}
                                    required
                                />
                            ))}
                        </div>
                    </AppCard>
                    <AppCard title={"Формы и действия роли"}>
                        <PermissionsTree name='permission_ids' tree={tree?.results || []}/>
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

export default RolesForm;