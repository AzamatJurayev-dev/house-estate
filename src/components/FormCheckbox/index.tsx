import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Checkbox } from "../ui/checkbox";
import RequiredStarIcon from "@/shared/icons/required-star-icon";
const FormCheckbox = ({
  label,
  name,
  showErrorMessage = false,
  required = false
}: {
  label?: string;
  name: string;
  showErrorMessage?: boolean;
  required?: boolean;
}) => {
  const { control } = useFormContext();
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <div className="flex items-center gap-2 ">
            <FormControl>
              <Checkbox
                {...field}
                className="border-input cursor-pointer data-[state=checked]:bg-[#3276FF] data-[state=checked]:border-[#3276FF] size-4"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            {label && (
              <FormLabel>
                {label}
                {required && (
                  <span>
                    <RequiredStarIcon />
                  </span>
                )}
              </FormLabel>
            )}
          </div>
          {showErrorMessage && <FormMessage />}
        </FormItem>
      )}
    />
  );
};
export default FormCheckbox;
