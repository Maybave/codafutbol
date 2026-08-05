import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

import { SelectOption } from "@/types/common";

interface PersonAdditionalDataProps {

  bloodTypes: SelectOption[];

  educationLevels: SelectOption[];

}

export default function PersonAdditionalData({
  bloodTypes,
  educationLevels
}: PersonAdditionalDataProps) {

  return (

    <section className="space-y-5">

      <header>

        <h2 className="text-lg font-semibold text-gray-900">

          Información adicional

        </h2>

        <p className="text-sm text-gray-500">

          Completa la información complementaria de la persona.

        </p>

      </header>

      <div className="grid gap-4">

        <Select
          id="blood_type_id"
          name="blood_type_id"
          label="Grupo sanguíneo"
          placeholder="Seleccione el grupo sanguíneo"
          options={bloodTypes}
        />

        <Select
          id="education_level_id"
          name="education_level_id"
          label="Nivel educativo"
          placeholder="Seleccione el nivel educativo"
          options={educationLevels}
        />

        <Input
          id="occupation"
          name="occupation"
          label="Profesión u ocupación"
          placeholder="Ingrese la profesión u ocupación"
        />

        <Input
          id="observations"
          name="observations"
          label="Observaciones"
          placeholder="Ingrese observaciones (opcional)"
        />

      </div>

    </section>

  );

}