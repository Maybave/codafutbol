import { ReactNode } from "react";

interface EmptyStateProps {

  title: string;

  description?: string;

  action?: ReactNode;

}

export default function EmptyState({
  title,
  description,
  action
}: EmptyStateProps) {

  return (

    <section
      className="
        flex
        flex-col
        items-center
        justify-center
        rounded-2xl
        border
        border-dashed
        border-gray-300
        bg-white
        px-6
        py-10
        text-center
      "
    >

      <h2
        className="
          text-lg
          font-semibold
          text-gray-900
        "
      >
        {title}
      </h2>

      {description && (

        <p
          className="
            mt-2
            max-w-md
            text-sm
            text-gray-500
          "
        >
          {description}
        </p>

      )}

      {action && (

        <div className="mt-6">

          {action}

        </div>

      )}

    </section>

  );

}