import {useFormContext} from "react-hook-form";
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "../ui/form";
import RequiredStarIcon from "@/shared/icons/required-star-icon";
import {AppAsyncSelect} from "@/components/AppAsyncSelect";
import {cn} from "@/lib/utils";
import {Input} from "@/components/ui/input";

type BaseOption = {
    id: string | number;
    name: string;
};

type FormAsyncSelectProps<
    T extends BaseOption,
    IsMulti extends boolean = false,
    LabelKey extends keyof T = "name",
    ValueKey extends keyof T = "id"
> = {
    name: string;
    label?: string;
    required?: boolean;
    showCode?: boolean;
    showErrorMessage?: boolean;
    isClearable?: boolean;
    disabled?: boolean;

    url: string;
    queryParam?: string;
    placeholder?: string;
    isMulti?: IsMulti;

    labelKey?: LabelKey;
    valueKey?: ValueKey;

    debounceMs?: number;
    minInputLength?: number;
    size?: "sm" | "md";
    params?: Record<string, any>;
    onChange?: (value: IsMulti extends true ? T[] : T | null) => void;
};

export function FormAsyncSelect<
    T extends BaseOption,
    IsMulti extends boolean = false,
    LabelKey extends keyof T = "name",
    ValueKey extends keyof T = "id"
>({
      name,
      label,
      required = false,
      showCode = false,
      showErrorMessage = false,
      disabled = false,
      onChange,
      params,
      ...selectProps
  }: FormAsyncSelectProps<T, IsMulti, LabelKey, ValueKey>) {
    const {control, watch} = useFormContext();

    return (
        <FormField
            control={control}
            name={name}
            render={({field}) => (
                <FormItem>
                    {label && (
                        <FormLabel className="flex items-center gap-1 truncate">
                            {label}
                            {required && <RequiredStarIcon/>}
                        </FormLabel>
                    )}

                    <FormControl>
                        <div className={cn('grid  gap-1 w-full', {
                            'grid-cols-[59px_1fr]': showCode
                        })}>
                            {showCode && <Input
                                className="w-[59px] 2xl:h-10 xl:h-9 rounded-[12px] shrink-0 p-2 border border-[#D5D7DA] shadow-xs text-[14px] placeholder:text-[#717680] text-center dark:border-input"
                                placeholder={'***'}
                                disabled={true}
                                value={
                                    watch(name)?.code || ""
                                }
                            />}
                            <AppAsyncSelect<T, IsMulti, LabelKey, ValueKey>
                                {...selectProps}
                                disabled={disabled}
                                value={field.value ?? null}
                                onChange={(val) => {
                                    field.onChange(val);
                                    onChange?.(val as any);
                                }}
                                params={params}
                            />
                        </div>
                    </FormControl>

                    {showErrorMessage && <FormMessage/>}
                </FormItem>
            )}
        />
    );
}
