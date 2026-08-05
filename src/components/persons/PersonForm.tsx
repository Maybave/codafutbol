"use client";

import Button from "@/components/ui/Button";

import PersonBasicData from "./sections/PersonBasicData";
import PersonDocumentData from "./sections/PersonDocumentData";
import PersonBirthData from "./sections/PersonBirthData";
import PersonLocationData from "./sections/PersonLocationData";
import PersonAdditionalData from "./sections/PersonAdditionalData";

import { SelectOption } from "@/types/common";

interface PersonFormProps {

  documentTypes: SelectOption[];

  genders: SelectOption[];

  nationalities: SelectOption[];

  departments: SelectOption[];

  municipalities: SelectOption[];

  bloodTypes: SelectOption[];

  educationLevels: SelectOption[];

}

export default function PersonForm({
  documentTypes,
  genders,
  nationalities,
  departments,
  municipalities,
  bloodTypes,
  educationLevels
}: PersonFormProps) {

  return (

    <form className="space-y-8">

      <PersonBasicData />

      <PersonDocumentData
        documentTypes={documentTypes}
      />

      <PersonBirthData
        genders={genders}
        nationalities={nationalities}
      />

      <PersonLocationData
        departments={departments}
        municipalities={municipalities}
      />

      <PersonAdditionalData
        bloodTypes={bloodTypes}
        educationLevels={educationLevels}
      />

      <div className="flex justify-end">

        <Button type="submit">

          Guardar Persona

        </Button>

      </div>

    </form>

  );

}