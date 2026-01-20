import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";
import type React from "react";
import { Button } from "../ui/button";
import { CircleXIcon } from "lucide-react";
import RequiredStarIcon from "@/shared/icons/required-star-icon";

const FormInput = ({
  name,
  label,
  variant = "light",
  placeholder,
  type = "text",
  icon,
  prefix,
  reset,
  disabled,
  showErrorMessage = false,
  required = false,
}: {
  name: string;
  label?: React.ReactNode;
  variant?: "light" | "dark";
  placeholder?: string;
  icon?: React.ReactNode;
  type?: string | "text" | "password";
  prefix?: React.ReactNode;
  reset?: boolean;
  disabled?: boolean;
  showErrorMessage?: boolean;
  required?: boolean;
}) => {
  const { control } = useFormContext();

  const labelClasses = cn("truncate line-clamp-1 font-medium flex item-center text-primary");


  const inputClasses = cn(
    "px-3 py-2 border h-12 rounded-lg  shadow-xs placeholder:text-[#717680] focus:outline-none focus:ring-2 focus:ring-offset-0 dark:border-input",
    {
      "text-white border border-[#374151] bg-[#0F172A] placeholder:text-gray-400":
        variant === "dark",
      "text-gray-900 border border-[#E5E7EB] bg-white": variant === "light",
    },
    icon && "pl-10",
    (prefix || reset) && "pr-10"
  );

  return (
    <div>
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem>
            {label && (
              <FormLabel className={labelClasses}>
                {label}
                {required && (
                  <span>
                    <RequiredStarIcon />
                  </span>
                )}
              </FormLabel>
            )}
            <FormControl>
              <div className="relative w-full">
                {icon && (
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
                    {icon}
                  </div>
                )}
                <Input
                  type={type}
                  autoComplete="off"
                  placeholder={placeholder}
                  {...field}
                  className={inputClasses}
                  disabled={disabled}
                />
                {prefix && (
                  <div className="absolute z-10 right-3 top-1/2 -translate-y-1/2">
                    {prefix}
                  </div>
                )}
                {field.value && reset && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "absolute  top-1/2 -translate-y-1/2 z-20 h-7 w-7 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100",
                      prefix ? "right-9" : "right-1"
                    )}
                    onClick={() => field.onChange("")}
                  >
                    <CircleXIcon className="h-4 w-4" />
                    <span className="sr-only">Clear</span>
                  </Button>
                )}
              </div>
            </FormControl>
            {showErrorMessage && <FormMessage />}
          </FormItem>
        )}
      />
    </div>
  );
};

export default FormInput;
