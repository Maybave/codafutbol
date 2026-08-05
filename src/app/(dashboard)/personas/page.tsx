import Link from "next/link";

import { getPersons } from "./actions";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import PersonList from "@/components/persons/PersonList";

export default async function PersonasPage() {

  const persons = await getPersons();

  return (

    <section className="space-y-6">

      {/* Encabezado */}

      <header>

        <h1 className="text-3xl font-bold text-gray-900">

          Personas

        </h1>

        <p className="mt-2 text-gray-500">

          Administra todas las personas registradas en CODAFUTBOL.

        </p>

      </header>

      {/* Acciones */}

      <section className="flex flex-col gap-3 sm:flex-row">

        <Input
          type="search"
          placeholder="Buscar por nombre o documento..."
        />

        <Link href="/personas/nuevo">

          <Button>

            Nueva Persona

          </Button>

        </Link>

      </section>

      {/* Resumen */}

      <p className="text-sm text-gray-500">

        Total de personas:

        <span className="ml-2 font-semibold">

          {persons.length}

        </span>

      </p>

      {/* Lista */}

      <PersonList
        persons={persons}
      />

    </section>

  );

}