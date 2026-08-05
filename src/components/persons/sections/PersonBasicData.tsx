import Input from "@/components/ui/Input";

export default function PersonBasicData() {

  return (

    <section className="space-y-5">

      <header>

        <h2 className="text-lg font-semibold text-gray-900">

          Datos personales

        </h2>

        <p className="text-sm text-gray-500">

          Ingresa los nombres y apellidos de la persona.

        </p>

      </header>

      <div className="grid gap-4">

        <Input
          id="first_name"
          name="first_name"
          label="Primer nombre"
          placeholder="Ej. Juan"
          autoComplete="given-name"
          required
        />

        <Input
          id="middle_name"
          name="middle_name"
          label="Segundo nombre"
          placeholder="Opcional"
          autoComplete="additional-name"
        />

        <Input
          id="last_name"
          name="last_name"
          label="Primer apellido"
          placeholder="Ej. Pérez"
          autoComplete="family-name"
          required
        />

        <Input
          id="second_last_name"
          name="second_last_name"
          label="Segundo apellido"
          placeholder="Opcional"
          autoComplete="family-name"
        />

      </div>

    </section>

  );

}