import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { SelectOption } from "@/types/common";

interface PersonDocumentDataProps {

  documentTypes: SelectOption[];

}

export default function PersonDocumentData({
  documentTypes
}: PersonDocumentDataProps) {

  return (

    <section className="space-y-5">

      <header>

        <h2 className="text-lg font-semibold text-gray-900">

          Documento de identidad

        </h2>

        <p className="text-sm text-gray-500">

          Selecciona el tipo de documento e ingresa el número de identificación.

        </p>

      </header>

      <div className="grid gap-4">

        <Select
          id="document_type_id"
          name="document_type_id"
          label="Tipo de documento"
          placeholder="Seleccione un tipo de documento"
          options={documentTypes}
          required
        />

        <Input
          id="document_number"
          name="document_number"
          label="Número de documento"
          placeholder="Ingrese el número de documento"
          autoComplete="off"
          required
        />

      </div>

    </section>

  );

}