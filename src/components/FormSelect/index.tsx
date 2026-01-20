import * as React from "react";
import {useFormContext} from "react-hook-form";
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "../ui/form";
import {cn} from "@/lib/utils";
import CustomSelect from "@/components/AppSelect";
import RequiredStarIcon from "@/shared/icons/required-star-icon";
import {Input} from "@/components/ui/input";

interface IProps {
    label?: string;
    options: { label: string; value: string | any, code?: string | any }[];
    name: string;
    icon?: React.ReactNode;
    placeholder?: string;
    position?: "header" | "entry";
    reset?: boolean;
    showErrorMessage?: boolean;
    required?: boolean;
    disabled?: boolean;
    isReactSelect?: boolean;
    inputPlaceholder?: string;
    showCode?: boolean
    menuPlacement?: 'auto' | 'top' | 'bottom'
}

const FormSelect = ({
                        label,
                        options,
                        name,
                        placeholder,
                        reset,
                        inputPlaceholder = "***",
                        showErrorMessage = false,
                        required = false,
                        disabled = false,
                        showCode = false,
                        menuPlacement = 'auto'
                    }: IProps) => {
    const {control} = useFormContext();

    const labelClasses = cn("truncate line-clamp-1 flex item-center");


    const {watch} = useFormContext()
    return (
        <FormField
            control={control}
            name={name}
            render={({field}) => (
                <FormItem>
                    {label && (
                        <FormLabel className={labelClasses}>
                            {label}{" "}
                            {required && (
                                <span>
                  <RequiredStarIcon/>
                </span>
                            )}
                        </FormLabel>
                    )}
                    <FormControl>
                        <div className={cn('grid  gap-1 w-full', {
                            'grid-cols-[59px_1fr]': showCode
                        })}>
                            {showCode && <Input
                                className="w-[59px] 2xl:h-10 xl:h-9 rounded-[12px] shrink-0 p-2 border border-[#D5D7DA] shadow-xs text-[14px] placeholder:text-[#717680] text-center dark:border-input"
                                placeholder={inputPlaceholder}
                                disabled={true}
                                value={
                                    options.find((opt) => opt.value === watch(name))?.code || ""
                                }
                            />}
                            <CustomSelect
                                menuPlacement={menuPlacement}
                                placeholder={placeholder}
                                isClearable={reset}
                                isDisabled={disabled}
                                options={options}
                                onChange={(val) => {
                                    field.onChange(val?.value)
                                }}
                                value={options.filter(item => item.value === field.value || null)}

                            />
                        </div>
                    </FormControl>
                    {showErrorMessage && <FormMessage/>}
                </FormItem>
            )}
        />
    );
};

export default FormSelect;
