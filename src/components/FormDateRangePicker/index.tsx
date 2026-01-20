"use client";

import { useFormContext } from "react-hook-form";
import {
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from "@/components/ui/form";
import RequiredStarIcon from "@/shared/icons/required-star-icon";
import {DateRangePickerForm} from "@/components/FormDateRangePicker/RangePicker.tsx";

const toValidDate = (v: unknown): Date | undefined => {
    if (!v) return undefined;
    const d = v instanceof Date ? v : new Date(v as any);
    return isNaN(d.getTime()) ? undefined : d;
};

export function FormDateRangePicker({
                                        beginName,
                                        endName,
                                        label,
                                        required,
                                    }: {
    beginName: string;
    endName: string;
    label?: string;
    required?: boolean;
}) { 
    const {
        watch,
        setValue,
        formState: { errors },
    } = useFormContext();

    const begin = toValidDate(watch(beginName));
    const end = toValidDate(watch(endName));

    const error =
        (errors as any)?.[beginName] || (errors as any)?.[endName];

    return (
        <FormItem>
            {label && (
                <FormLabel className="flex items-center gap-1">
                    {label}
                    {required && <RequiredStarIcon />}
                </FormLabel>
            )}

            <FormControl>
                <DateRangePickerForm
                    value={begin && end ? { from: begin, to: end } : undefined}
                    onChange={(range) => {
                        setValue(beginName, range?.from, {
                            shouldValidate: true,
                            shouldDirty: true,
                        });
                        setValue(endName, range?.to, {
                            shouldValidate: true,
                            shouldDirty: true,
                        });

                    }}
                />
            </FormControl>

            {error && <FormMessage>{error.message as string}</FormMessage>}
        </FormItem>
    );
}
