import DateInput from "@/components/ui/DateInput";
import Select from "@/components/ui/Select";

import { SelectOption } from "@/types/common";

interface PersonBirthDataProps {

  genders: SelectOption[];

  nationalities: SelectOption[];

}

export default function PersonBirthData({
  genders,
  nationalities
}: PersonBirthDataProps) {

  return (

    <section className="space-y-5">

      <header>

        <h2 className="text-lg font-semibold text-gray-900">

          Información de nacimiento

        </h2>

        <p className="text-sm text-gray-500">

          Registra la fecha de nacimiento, el sexo y la nacionalidad.

        </p>

      </header>

      <div className="grid gap-4">

        <DateInput
          id="birth_date"
          name="birth_date"
          label="Fecha de nacimiento"
          required
        />

        <Select
          id="gender"
          name="gender"
          label="Sexo"
          placeholder="Seleccione el sexo"
          options={genders}
          required
        />

        <Select
          id="nationality_country_id"
          name="nationality_country_id"
          label="Nacionalidad"
          placeholder="Seleccione la nacionalidad"
          options={nationalities}
          required
        />

      </div>

    </section>

  );

}