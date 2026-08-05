import { ReactNode } from "react";

interface CardProps {

  children: ReactNode;

  className?: string;

}

export default function Card({
  children,
  className = ""
}: CardProps) {

  return (

    <article
      className={`
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-4
        shadow-sm
        transition-shadow
        hover:shadow-md
        ${className}
      `}
    >

      {children}

    </article>

  );

}