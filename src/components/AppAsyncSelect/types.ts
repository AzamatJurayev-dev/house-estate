
export type BaseOption = {
    id: string | number;
    name: string;
};

export type AppAsyncSelectProps<
    T extends BaseOption,
    IsMulti extends boolean = false,
    LabelKey extends keyof T = "name",
    ValueKey extends keyof T = "id"

> = {
    url: string;
    queryParam?: string;
    placeholder?: string;
    isMulti?: IsMulti;
    disabled?: boolean;
    labelKey?: LabelKey;
    valueKey?: ValueKey;
    debounceMs?: number;
    minInputLength?: number;
    size?: "sm" | "md";
    value?: T | T[] | null;
    onChange?: (value: T | T[] | null) => void;
    params?: Record<string, any>;
};