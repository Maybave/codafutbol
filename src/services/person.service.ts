/**
 * ============================================================
 * CODAFUTBOL
 * Person Service
 * Reglas de negocio del módulo Personas
 * ============================================================
 */

import { UUID } from "@/types/common";
import { Person, PersonStatus } from "@/types/person";
import { PersonRepository } from "@/repositories/person.repository";

export class PersonService {

  private readonly repository = new PersonRepository();

  /**
   * Obtener todas las personas.
   */
  async findAll(): Promise<Person[]> {
    return await this.repository.findAll();
  }

  /**
   * Buscar una persona por ID.
   */
  async findById(
    id: UUID
  ): Promise<Person | null> {

    return await this.repository.findById(id);
  }

  /**
   * Crear una nueva persona.
   */
  async create(
    person: Partial<Person>
  ): Promise<Person> {

    const documentNumber =
      person.document_number?.trim();

    if (!documentNumber) {
      throw new Error(
        "El número de documento es obligatorio."
      );
    }

    person.document_number = documentNumber;

    const exists =
      await this.repository.existsDocument(
        documentNumber
      );

    if (exists) {
      throw new Error(
        "Ya existe una persona registrada con ese número de documento."
      );
    }

    return await this.repository.create(person);
  }

  /**
   * Actualizar una persona.
   */
  async update(
    id: UUID,
    person: Partial<Person>
  ): Promise<Person> {

    const currentPerson =
      await this.repository.findById(id);

    if (!currentPerson) {
      throw new Error(
        "La persona no existe."
      );
    }

    if (
      person.document_number &&
      person.document_number.trim() !== currentPerson.document_number
    ) {

      const exists =
        await this.repository.existsDocument(
          person.document_number.trim()
        );

      if (exists) {
        throw new Error(
          "Ya existe otra persona con ese número de documento."
        );
      }

      person.document_number =
        person.document_number.trim();
    }

    return await this.repository.update(
      id,
      person
    );
  }

  /**
   * Cambiar el estado de una persona.
   */
  async changeStatus(
    id: UUID,
    status: PersonStatus
  ): Promise<void> {

    const currentPerson =
      await this.repository.findById(id);

    if (!currentPerson) {
      throw new Error(
        "La persona no existe."
      );
    }

    await this.repository.changeStatus(
      id,
      status
    );
  }

  /**
   * Total de personas registradas.
   */
  async count(): Promise<number> {
    return await this.repository.count();
  }

}