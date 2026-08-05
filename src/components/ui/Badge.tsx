import { ReactNode } from "react";

export type BadgeVariant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "secondary";

interface BadgeProps {

  children: ReactNode;

  variant?: BadgeVariant;

  className?: string;

}

export default function Badge({
  children,
  variant = "secondary",
  className = ""
}: BadgeProps) {

  const variants = {

    primary:
      "bg-blue-100 text-blue-700",

    success:
      "bg-green-100 text-green-700",

    warning:
      "bg-yellow-100 text-yellow-800",

    danger:
      "bg-red-100 text-red-700",

    info:
      "bg-cyan-100 text-cyan-700",

    secondary:
      "bg-gray-100 text-gray-700"

  };

  return (

    <span
      className={`
        inline-flex
        items-center
        justify-center
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        whitespace-nowrap
        ${variants[variant]}
        ${className}
      `}
    >

      {children}

    </span>

  );

}