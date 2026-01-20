import {cn} from "@/lib/utils.ts";

export const classNames = {
        control: ({isFocused, menuIsOpen, isDisabled}: {
            isFocused: boolean;
            isDisabled: boolean;
            menuIsOpen: boolean
        }) =>
            cn(
                "flex min-w-0 w-full items-center justify-between gap-2 overflow-hidden whitespace-nowrap h-10",
                "rounded-lg border border-input bg-background px-3 text-sm shadow-xs",
                "transition-[color,box-shadow] outline-none",
                "disabled:cursor-not-allowed disabled:opacity-50",
                "dark:bg-input/30 dark:border-input",
                (isFocused || menuIsOpen) &&
                "border-[#2563EB] ring-4 ring-[#3B82F640] ring-offset-1 dark:border-[#2563EB]",
                !(isFocused || menuIsOpen) && "border-slate-200",
                isDisabled && 'opacity-50'
            ),

        valueContainer: () =>
            "flex min-w-0 items-center gap-2 overflow-hidden",

        singleValue:
            () =>
                "truncate text-slate-900 dark:text-slate-100",

        placeholder:
            () =>
                "truncate text-muted-foreground",

        input:
            () =>
                "m-0 p-0 text-slate-900 dark:text-slate-100",

        indicatorsContainer:
            () =>
                "flex items-center gap-1 pr-1",

        dropdownIndicator:
            () =>
                "text-muted-foreground hover:text-foreground transition",

        clearIndicator:
            () =>
                "text-muted-foreground hover:text-foreground transition",

        menu:
            () =>
                cn(
                    "  mt-2 rounded-md border bg-popover text-popover-foreground shadow-md text-sm",
                    "dark:border-slate-700"
                ),

        menuList:
            () =>
                "!max-h-60 overflow-auto p-1",

        option:
            ({isFocused, isSelected}: { isFocused: boolean; isSelected: boolean }) =>
                cn(
                    "relative  flex cursor-pointer select-none items-center rounded-sm mb-1 px-3 py-2  outline-none",
                    "text-slate-900 dark:text-slate-100 text-sm",

                    isSelected &&
                    "bg-accent text-accent-foreground",

                    !isSelected && !isFocused &&
                    "bg-transparent",
                    !isSelected && "hover:bg-input/50"
                ),

        groupHeading:
            () =>
                "px-2 py-1.5 text-sm font-medium text-muted-foreground",

        noOptionsMessage:
            () =>
                "p-3 text-sm text-muted-foreground",
    }
;

export const styles = {
    control: (base: any) => ({...base, boxShadow: "none"}),
    indicatorSeparator: () => ({display: "none"}),
};