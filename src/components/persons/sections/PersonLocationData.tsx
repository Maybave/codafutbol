import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

import { SelectOption } from "@/types/common";

interface PersonLocationDataProps {

  departments: SelectOption[];

  municipalities: SelectOption[];

}

export default function PersonLocationData({
  departments,
  municipalities
}: PersonLocationDataProps) {

  return (

    <section className="space-y-5">

      <header>

        <h2 className="text-lg font-semibold text-gray-900">

          Lugar de residencia

        </h2>

        <p className="text-sm text-gray-500">

          Registra el departamento, municipio y dirección de residencia.

        </p>

      </header>

      <div className="grid gap-4">

        <Select
          id="department_id"
          name="department_id"
          label="Departamento"
          placeholder="Seleccione un departamento"
          options={departments}
        />

        <Select
          id="municipality_id"
          name="municipality_id"
          label="Municipio"
          placeholder="Seleccione un municipio"
          options={municipalities}
        />

        <Input
          id="address"
          name="address"
          label="Dirección"
          placeholder="Ingrese la dirección de residencia"
          autoComplete="street-address"
        />

      </div>

    </section>

  );

}