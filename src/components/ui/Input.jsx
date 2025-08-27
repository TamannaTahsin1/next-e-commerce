import { cn } from "@/lib/utils";

const Input = ({
  readOnly = false,
  ref,
  type = "text",
  register,
  name,
  placeholder,
  label,
  className,
  parentClassName,
  defaultValue,
  ...props
}) => {
  return (
    <div className={cn("group relative rounded-lg", parentClassName)}>
      <input
        className={cn(
          " w-full rounded-lg border border-gray-300 px-4  py-2 text-sm duration-300 focus:outline-none ",
          className
        )}
        name={name}
        type={type}
        placeholder={placeholder}
        {...register(`${name}`, {
          required: `${name} is required!`,
        })}
        defaultValue={defaultValue}
        readOnly={readOnly ? true : false}
        required
      />
    </div>
  );
};

export default Input;
