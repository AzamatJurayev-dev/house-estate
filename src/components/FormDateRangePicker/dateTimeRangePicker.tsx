"use client";

import { useState } from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type DateRangeValue = {
  from?: Date;
  to?: Date;
};

type Props = {
  value?: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  disabled?: boolean;
  className?: string;
};

export function RangeDatePickerWithTime({
                                          value,
                                          onChange,
                                          disabled,
                                          className,
                                        }: Props) {
  const [open, setOpen] = useState<"from" | "to" | null>(null);
  const [tempFrom, setTempFrom] = useState<Date | undefined>(value?.from);
  const [tempTo, setTempTo] = useState<Date | undefined>(value?.to);

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 12 }, (_, i) => i * 5);
  const formatType = "dd.MM.yyyy HH:mm";

  const updateTime = (
      date: Date | undefined,
      type: "hour" | "minute",
      value: number
  ) => {
    if (!date) return;
    const newDate = new Date(date);
    type === "hour"
        ? newDate.setHours(value)
        : newDate.setMinutes(value);
    return newDate;
  };

  const renderPicker = (
      tempDate: Date | undefined,
      setTempDate: (d?: Date) => void,
      onOk: () => void
  ) => (
      <div className="flex flex-col">
        <div className="flex">
          <Calendar
              mode="single"
              selected={tempDate}
              onSelect={setTempDate}
              captionLayout="dropdown"
              startMonth={new Date(1900, 0)}
              endMonth={new Date(2100, 11)}
          />

          <div className="flex divide-x">
            <ScrollArea>
              <div className="flex flex-col p-2">
                {hours.map((h) => (
                    <Button
                        key={h}
                        size="icon"
                        variant={tempDate?.getHours() === h ? "default" : "ghost"}
                        onClick={() =>
                            setTempDate(updateTime(tempDate, "hour", h))
                        }
                    >
                      {h}
                    </Button>
                ))}
              </div>
            </ScrollArea>

            <ScrollArea>
              <div className="flex flex-col p-2">
                {minutes.map((m) => (
                    <Button
                        key={m}
                        size="icon"
                        variant={tempDate?.getMinutes() === m ? "default" : "ghost"}
                        onClick={() =>
                            setTempDate(updateTime(tempDate, "minute", m))
                        }
                    >
                      {m.toString().padStart(2, "0")}
                    </Button>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        <div className="flex justify-end p-2">
          <Button size="sm" onClick={onOk}>
            OK
          </Button>
        </div>
      </div>
  );

  return (
      <div
          className={`grid grid-cols-2 gap-2 border rounded-xl h-10 ${className}`}
      >
        <Popover open={open === "from"} onOpenChange={(v) => v && setOpen("from")}>
          <PopoverTrigger asChild>
            <Button variant="ghost" disabled={disabled}>
              <CalendarIcon />
              {value?.from
                  ? format(value.from, formatType)
                  : "Start date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0">
            {renderPicker(tempFrom, setTempFrom, () => {
              onChange({ ...value, from: tempFrom });
              setOpen(null);
            })}
          </PopoverContent>
        </Popover>

        <Popover open={open === "to"} onOpenChange={(v) => v && setOpen("to")}>
          <PopoverTrigger asChild>
            <Button variant="ghost" disabled={disabled}>
              <CalendarIcon />
              {value?.to ? format(value.to, formatType) : "End date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0">
            {renderPicker(tempTo, setTempTo, () => {
              onChange({ ...value, to: tempTo });
              setOpen(null);
            })}
          </PopoverContent>
        </Popover>
      </div>
  );
}
