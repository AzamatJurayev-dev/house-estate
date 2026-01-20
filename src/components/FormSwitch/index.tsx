import {useFormContext} from "react-hook-form";
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "../ui/form";
import RequiredStarIcon from "@/shared/icons/required-star-icon";
import {Switch} from "@/components/ui/switch.tsx";

const FormSwitch = ({
                        label,
                        name,
                        showErrorMessage = false,
                        required = false
                    }: {
    label?: string;
    name: string;
    showErrorMessage?: boolean;
    required?: boolean;
}) => {
    const {control} = useFormContext();
    return (
        <FormField
            control={control}
            name={name}
            render={({field}) => (
                <FormItem>
                    <div className="flex items-center gap-2 ">
                        <FormControl>
                            <Switch
                                {...field}
                                checked={field.value}
                                onCheckedChange={field.onChange}
                            />
                        </FormControl>
                        {label && (
                            <FormLabel>
                                {label}
                                {required && (
                                    <span>
                    <RequiredStarIcon/>
                  </span>
                                )}
                            </FormLabel>
                        )}
                    </div>
                    {showErrorMessage && <FormMessage/>}
                </FormItem>
            )}
        />
    );
};
export default FormSwitch;
