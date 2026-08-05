import Link from "next/link";

import { Person, PersonStatus } from "@/types/person";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface PersonCardProps {
  person: Person;
}

const STATUS_LABELS: Record<PersonStatus, string> = {
  ACTIVE: "Activo",
  INACTIVE: "Inactivo",
  SUSPENDED: "Suspendido",
  RETIRED: "Retirado",
  DECEASED: "Fallecido",
};

export default function PersonCard({
  person,
}: PersonCardProps) {

  const badgeVariant =
    person.status === "ACTIVE"
      ? "success"
      : person.status === "SUSPENDED"
      ? "warning"
      : person.status === "INACTIVE"
      ? "secondary"
      : "danger";

  return (

    <Card>

      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0 flex-1">

          <h3 className="truncate text-base font-semibold text-gray-900">
            {person.full_name}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Documento: {person.document_number}
          </p>

        </div>

        <Badge variant={badgeVariant}>
          {STATUS_LABELS[person.status]}
        </Badge>

      </div>

      <div className="mt-4 flex justify-end">

        <Link href={`/personas/${person.id}`}>

          <Button variant="secondary">
            Ver
          </Button>

        </Link>

      </div>

    </Card>

  );

}