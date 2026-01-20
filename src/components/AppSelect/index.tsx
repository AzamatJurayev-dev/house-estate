import ReactSelect, {type Props as RSProps, components as RSComponents} from "react-select";
import {cn} from "@/lib/utils";

export type Option = { value: string | number; label: string };

type Props = RSProps<Option, false> & {
    size?: "sm" | "md";
};

export default function AppSelect({size = "md", ...rest}: Props) {

    const classNames = {
            control: ({isFocused, menuIsOpen, isDisabled}: {
                isFocused: boolean;
                isDisabled: boolean;
                menuIsOpen: boolean
            }) =>
                cn(
                    "flex min-w-0 w-full items-center justify-between gap-2 overflow-hidden whitespace-nowrap",
                    "rounded-md border border-input bg-background px-3 text-sm shadow-xs",
                    "transition-[color,box-shadow] outline-none",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    "dark:bg-input/30 dark:border-input",
                    size === "sm" && "h-[40px] py-[9px] rounded-xl",
                    size === "md" && "h-10 py-2",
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
                        "z-50 mt-2 rounded-md border bg-popover text-popover-foreground shadow-md text-sm",
                        "dark:border-slate-700"
                    ),

            menuList:
                () =>
                    "!max-h-60 overflow-auto p-1",

            option:
                ({isFocused, isSelected}: { isFocused: boolean; isSelected: boolean }) =>
                    cn(
                        "relative flex cursor-pointer select-none items-center rounded-sm mb-1 px-3 py-2  outline-none",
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


    const DropdownIndicator = (props: any) => {
        return (
            <RSComponents.DropdownIndicator {...props}>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                          strokeLinejoin="round"/>
                </svg>
            </RSComponents.DropdownIndicator>
        );
    };

    const ClearIndicator = (props: any) => {
        return (
            <RSComponents.ClearIndicator {...props}>
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <path d="M6 6l8 8M14 6L6 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                          strokeLinejoin="round"/>
                </svg>
            </RSComponents.ClearIndicator>
        );
    };

    const styles = {
        control: (base: any) => ({...base, boxShadow: "none", borderRadius: undefined}),
        indicatorSeparator: (base: any) => ({...base, display: "none"}),
    };

    return (
        <ReactSelect
            unstyled
            styles={styles}
            classNames={classNames as any}
            components={{DropdownIndicator, ClearIndicator}}
            {...rest}
        />
    );
}
