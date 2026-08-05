import PersonForm from "@/components/persons/PersonForm";

import { SelectOption } from "@/types/common";

const documentTypes: SelectOption[] = [
  { value: "cc", label: "Cédula de ciudadanía" },
  { value: "ce", label: "Cédula de extranjería" },
  { value: "ti", label: "Tarjeta de identidad" },
  { value: "pp", label: "Pasaporte" }
];

const genders: SelectOption[] = [
  { value: "male", label: "Masculino" },
  { value: "female", label: "Femenino" },
  { value: "other", label: "Otro" }
];

const nationalities: SelectOption[] = [
  { value: "co", label: "Colombia" }
];

const departments: SelectOption[] = [
  { value: "bolivar", label: "Bolívar" },
  { value: "atlantico", label: "Atlántico" },
  { value: "cordoba", label: "Córdoba" }
];

const municipalities: SelectOption[] = [
  { value: "cartagena", label: "Cartagena" },
  { value: "turbaco", label: "Turbaco" },
  { value: "arjona", label: "Arjona" }
];

const bloodTypes: SelectOption[] = [
  { value: "o+", label: "O+" },
  { value: "o-", label: "O-" },
  { value: "a+", label: "A+" },
  { value: "a-", label: "A-" },
  { value: "b+", label: "B+" },
  { value: "b-", label: "B-" },
  { value: "ab+", label: "AB+" },
  { value: "ab-", label: "AB-" }
];

const educationLevels: SelectOption[] = [
  { value: "primary", label: "Primaria" },
  { value: "secondary", label: "Secundaria" },
  { value: "technical", label: "Técnico" },
  { value: "technologist", label: "Tecnólogo" },
  { value: "professional", label: "Profesional" },
  { value: "specialization", label: "Especialización" },
  { value: "master", label: "Maestría" },
  { value: "doctorate", label: "Doctorado" }
];

export default function NuevaPersonaPage() {

  return (

    <section className="space-y-6">

      <header>

        <h1 className="text-2xl font-bold text-gray-900">

          Nueva persona

        </h1>

        <p className="text-sm text-gray-500">

          Registra una nueva persona en CODAFUTBOL.

        </p>

      </header>

      <PersonForm
        documentTypes={documentTypes}
        genders={genders}
        nationalities={nationalities}
        departments={departments}
        municipalities={municipalities}
        bloodTypes={bloodTypes}
        educationLevels={educationLevels}
      />

    </section>

  );

}