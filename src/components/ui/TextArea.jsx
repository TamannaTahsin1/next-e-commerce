import { cn } from "@/lib/utils";

const TextArea = ({
  register,
  name,
  placeholder = "Write here",
  label,
  className,
}) => {
  return (
    <div className="border border-slate-300  rounded-xl px-3 py-2 w-full flex flex-col gap-1">
      <label className="text-[13px]" htmlFor={label}>
        {label}
      </label>
      <textarea
        className={cn(
          "w-full focus:outline-none font-medium placeholder:font-light",
          className
        )}
        placeholder={placeholder}
        {...register(`${name}`, {
          required: `${name} is required!`,
        })}
      />
    </div>
  );
};

export default TextArea;
