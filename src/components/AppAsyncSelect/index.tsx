import {useMemo} from "react";
import AsyncSelect from "react-select/async";
import {components as RSComponents} from "react-select";
import $api from "@/utils/axiosRequest";
import {useQueryClient} from "@tanstack/react-query";
import type {AppAsyncSelectProps, BaseOption} from "@/components/AppAsyncSelect/types.ts";
import {classNames, styles} from "@/components/AppAsyncSelect/style.ts";

function debouncePromise<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    delay: number
) {
    let timer: ReturnType<typeof setTimeout>;

    return (...args: Parameters<T>): ReturnType<T> =>
        new Promise((resolve, reject) => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                fn(...args).then(resolve).catch(reject);
            }, delay);
        }) as ReturnType<T>;
}

export function AppAsyncSelect<
    T extends BaseOption,
    IsMulti extends boolean = false,
    LabelKey extends keyof T = "name",
    ValueKey extends keyof T = "id"
>({
      url,
      queryParam = "search",
      placeholder = "Выберите",
      isMulti,
      disabled,
      labelKey = "name" as LabelKey,
      valueKey = "id" as ValueKey,
      debounceMs = 400,
      minInputLength = 1,
      onChange,
      params,
      ...rest
  }: AppAsyncSelectProps<T, IsMulti, LabelKey, ValueKey>) {


    const DropdownIndicator = (props: any) => (
        <RSComponents.DropdownIndicator {...props}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
        </RSComponents.DropdownIndicator>
    );

    const ClearIndicator = (props: any) => (
        <RSComponents.ClearIndicator {...props}>
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <path d="M6 6l8 8M14 6L6 14" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
        </RSComponents.ClearIndicator>
    );

    const queryClient = useQueryClient();

    const fetchOptions = async (inputValue: string): Promise<T[]> => {
        if (inputValue && inputValue.length < minInputLength) return [];

        return queryClient.fetchQuery({
            queryKey: [url, inputValue, params],
            queryFn: async () => {
                const res = await $api.get(url, {
                    params: {
                        [queryParam]: inputValue,
                        ...params,
                    },
                });

                const data =
                    res.data?.data ??
                    res.data?.items ??
                    res.data?.results ??
                    res.data;

                return Array.isArray(data) ? data : [];
            },
            staleTime: 5 * 60 * 1000,
        });
    };


    const loadOptions = useMemo(
        () => debouncePromise(fetchOptions, debounceMs),
        [url, queryParam, debounceMs, minInputLength, params]
    );

    return (
        <AsyncSelect<T, IsMulti>
            key={JSON.stringify(params)}
            unstyled
            cacheOptions
            defaultOptions
            loadOptions={loadOptions}
            placeholder={placeholder}
            isMulti={isMulti}
            styles={styles}
            onChange={(val) => {
                onChange?.(val as any);
            }}
            classNames={classNames as any}
            components={{DropdownIndicator, ClearIndicator}}
            getOptionLabel={(o) => String(o[labelKey])}
            getOptionValue={(o) => String(o[valueKey])}
            isDisabled={disabled}
            menuPosition="absolute"
            menuPlacement="auto"
            {...rest}
        />
    );
}
