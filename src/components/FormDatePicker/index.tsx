"use client";

import {useFormContext} from "react-hook-form";
import {useState} from "react";
import {format} from "date-fns";
import {ru, uz} from "date-fns/locale";
import {useTranslation} from "react-i18next";
import {CalendarIcon} from "lucide-react";

import {cn} from "@/lib/utils";
import {Button} from "@/components/ui/button";
import {Calendar} from "@/components/ui/calendar";
import {
    Popover,
    PopoverTrigger,
    PopoverContent,
} from "@/components/ui/popover";
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {ScrollArea} from "@/components/ui/scroll-area";
import RequiredStarIcon from "@/shared/icons/required-star-icon";

const toDate = (value: unknown): Date | undefined => {
    if (!value) return undefined;
    if (value instanceof Date) return value;

    const parsed = new Date(value as any);
    return isNaN(parsed.getTime()) ? undefined : parsed;
};

export default function FormDatePicker({
                                           label,
                                           placeholder,
                                           name,
                                           showErrorMessage = false,
                                           className,
                                           required = false,
                                           disabled = false,
                                           showTimeSelect = false,
                                           minDate,
                                       }: {
    label?: string;
    placeholder?: string;
    className?: string;
    name: string;
    showErrorMessage?: boolean;
    required?: boolean;
    disabled?: boolean;
    showTimeSelect?: boolean;
    minDate?: Date;
}) {
    const {control} = useFormContext();
    const [isOpen, setOpen] = useState(false);
    const {i18n} = useTranslation();

    const locale = i18n.language === "uz" ? uz : ru;

    const handleTimeChange = (
        current: Date | undefined,
        type: "hour" | "minute",
        value: number
    ) => {
        const base = current ? new Date(current) : new Date();
        if (type === "hour") base.setHours(value);
        if (type === "minute") base.setMinutes(value);
        return base;
    };

    return (
        <FormField
            control={control}
            name={name}
            render={({field, fieldState}) => {
                const valueDate = toDate(field.value);

                return (
                    <FormItem className="flex flex-col gap-0">
                        {label && (
                            <FormLabel className="truncate flex items-center gap-1">
                                {label}
                                {required && <RequiredStarIcon/>}
                            </FormLabel>
                        )}

                        <Popover open={isOpen} onOpenChange={setOpen}>
                            <PopoverTrigger disabled={disabled} asChild>
                                <FormControl>
                                    <Button
                                        disabled={disabled}
                                        variant="outline"
                                        size="lg"
                                        data-empty={!valueDate}
                                        className={cn(
                                            "justify-start text-left rounded-lg font-normal truncate mt-1.5",
                                            "data-[empty=true]:text-muted-foreground",
                                            "data-[state=open]:ring-4 data-[state=open]:ring-[#3B82F640]",
                                            className,
                                            fieldState.invalid &&
                                            "border-[#EF4444] ring-[#EF4444]/25"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4"/>
                                        {valueDate
                                            ? format(
                                                valueDate,
                                                showTimeSelect
                                                    ? "dd.MM.yyyy HH:mm"
                                                    : "dd.MM.yyyy"
                                            )
                                            : placeholder}
                                    </Button>
                                </FormControl>
                            </PopoverTrigger>

                            <PopoverContent
                                className={cn("p-0", showTimeSelect && "w-md")}
                            >
                                <div className="flex flex-col sm:flex-row">
                                    <Calendar
                                        disabled={(date) => {
                                            if (!date || !minDate) return false;
                                            return date < minDate;
                                        }}
                                        captionLayout="dropdown"
                                        startMonth={new Date(1900, 11)}
                                        endMonth={new Date(2100, 11)}
                                        mode="single"
                                        locale={locale}
                                        selected={valueDate}
                                        defaultMonth={valueDate ?? new Date()}
                                        onSelect={(date) => {
                                            if (!date) return;

                                            const current =
                                                valueDate ?? new Date();

                                            date.setHours(
                                                current.getHours()
                                            );
                                            date.setMinutes(
                                                current.getMinutes()
                                            );

                                            field.onChange(date);
                                        }}
                                    />

                                    {showTimeSelect && (
                                        <div className="flex divide-x border-t sm:border-t-0">
                                            <ScrollArea className="h-[260px] w-24">
                                                <div className="flex flex-col p-2">
                                                    {Array.from(
                                                        {length: 24},
                                                        (_, i) => i
                                                    ).map((hour) => (
                                                        <Button
                                                            key={hour}
                                                            size="icon"
                                                            variant={
                                                                valueDate?.getHours() ===
                                                                hour
                                                                    ? "default"
                                                                    : "ghost"
                                                            }
                                                            className="h-8 w-full"
                                                            onClick={() =>
                                                                field.onChange(
                                                                    handleTimeChange(
                                                                        valueDate,
                                                                        "hour",
                                                                        hour
                                                                    )
                                                                )
                                                            }
                                                        >
                                                            {hour
                                                                .toString()
                                                                .padStart(
                                                                    2,
                                                                    "0"
                                                                )}
                                                        </Button>
                                                    ))}
                                                </div>
                                            </ScrollArea>

                                            <ScrollArea className="h-[260px] w-24">
                                                <div className="flex flex-col p-2">
                                                    {Array.from(
                                                        {length: 12},
                                                        (_, i) => i * 5
                                                    ).map((minute) => (
                                                        <Button
                                                            key={minute}
                                                            size="icon"
                                                            variant={
                                                                valueDate?.getMinutes() ===
                                                                minute
                                                                    ? "default"
                                                                    : "ghost"
                                                            }
                                                            className="h-8 w-full"
                                                            onClick={() =>
                                                                field.onChange(
                                                                    handleTimeChange(
                                                                        valueDate,
                                                                        "minute",
                                                                        minute
                                                                    )
                                                                )
                                                            }
                                                        >
                                                            {minute
                                                                .toString()
                                                                .padStart(
                                                                    2,
                                                                    "0"
                                                                )}
                                                        </Button>
                                                    ))}
                                                </div>
                                            </ScrollArea>
                                        </div>
                                    )}
                                </div>
                            </PopoverContent>
                        </Popover>

                        {showErrorMessage && <FormMessage/>}
                    </FormItem>
                );
            }}
        />
    );
}
