import { forwardRef, InputHTMLAttributes } from "react";

interface DateInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {

  label?: string;

  error?: string;

}

const DateInput = forwardRef<
  HTMLInputElement,
  DateInputProps
>(
  (
    {
      label,
      error,
      className = "",
      id,
      ...props
    },
    ref
  ) => {

    return (

      <div className="flex w-full flex-col gap-1">

        {label && (

          <label
            htmlFor={id}
            className="text-sm font-medium text-gray-700"
          >
            {label}
          </label>

        )}

        <input
          ref={ref}
          id={id}
          type="date"
          className={`
            w-full
            rounded-xl
            border
            border-gray-300
            bg-white
            px-4
            py-3
            text-sm
            outline-none
            transition

            focus:border-blue-600
            focus:ring-2
            focus:ring-blue-100

            disabled:bg-gray-100
            disabled:text-gray-500
            disabled:cursor-not-allowed

            ${error ? "border-red-500" : ""}

            ${className}
          `}
          {...props}
        />

        {error && (

          <span className="text-sm text-red-600">

            {error}

          </span>

        )}

      </div>

    );

  }
);

DateInput.displayName = "DateInput";

export default DateInput;