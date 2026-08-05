import { forwardRef, SelectHTMLAttributes } from "react";

import { SelectOption } from "@/types/common";

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {

  label?: string;

  error?: string;

  options: SelectOption[];

  placeholder?: string;

}

const Select = forwardRef<
  HTMLSelectElement,
  SelectProps
>(
  (
    {
      label,
      error,
      options,
      placeholder = "Seleccione una opción",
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

        <select
          ref={ref}
          id={id}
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
        >

          <option value="">
            {placeholder}
          </option>

          {options.map((option) => (

            <option
              key={String(option.value)}
              value={String(option.value)}
            >
              {option.label}
            </option>

          ))}

        </select>

        {error && (

          <span className="text-sm text-red-600">

            {error}

          </span>

        )}

      </div>

    );

  }
);

Select.displayName = "Select";

export default Select;