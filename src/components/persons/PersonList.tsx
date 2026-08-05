import { Person } from "@/types/person";

import EmptyState from "@/components/ui/EmptyState";

import PersonCard from "./PersonCard";

interface PersonListProps {

  persons: Person[];

}

export default function PersonList({
  persons
}: PersonListProps) {

  if (persons.length === 0) {

    return (

      <EmptyState
        title="No hay personas registradas"
        description="Cuando registres la primera persona aparecerá aquí."
      />

    );

  }

  return (

    <section className="space-y-3">

      {persons.map((person) => (

        <PersonCard
          key={person.id}
          person={person}
        />

      ))}

    </section>

  );

}