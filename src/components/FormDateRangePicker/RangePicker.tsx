import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverTrigger,
    PopoverContent,
} from "@/components/ui/popover";

type Props = {
    value?: DateRange;
    onChange: (range?: DateRange) => void;
    disabled?: boolean;
    formatType?: string;
};

export function DateRangePickerForm({
                                        value,
                                        onChange,
                                        disabled,
                                        formatType = "yyyy/MM/dd",
                                    }: Props) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    disabled={disabled}
                    variant="outline"
                    className="h-11 w-full justify-start text-left font-normal"
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {value?.from ? (
                        value.to ? (
                            <>
                                {format(value.from, formatType)} →{" "}
                                {format(value.to, formatType)}
                            </>
                        ) : (
                            format(value.from, formatType)
                        )
                    ) : (
                        <span className="text-muted-foreground">
              yyyy/mm/dd → yyyy/mm/dd
            </span>
                    )}
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="range"
                    numberOfMonths={2}
                    selected={value}
                    onSelect={onChange}
                />
            </PopoverContent>
        </Popover>
    );
}
