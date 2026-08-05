"use server";

import { revalidatePath } from "next/cache";

import { UUID } from "@/types/common";
import { Person, PersonStatus } from "@/types/person";
import { PersonService } from "@/services/person.service";

const personService = new PersonService();

/**
 * Obtener todas las personas.
 */
export async function getPersons(): Promise<Person[]> {
  return await personService.findAll();
}

/**
 * Obtener una persona por ID.
 */
export async function getPersonById(
  id: UUID
): Promise<Person | null> {
  return await personService.findById(id);
}

/**
 * Crear una persona.
 */
export async function createPerson(
  person: Partial<Person>
): Promise<Person> {

  const createdPerson =
    await personService.create(person);

  revalidatePath("/personas");

  return createdPerson;
}

/**
 * Actualizar una persona.
 */
export async function updatePerson(
  id: UUID,
  person: Partial<Person>
): Promise<Person> {

  const updatedPerson =
    await personService.update(
      id,
      person
    );

  revalidatePath("/personas");

  return updatedPerson;
}

/**
 * Cambiar estado.
 */
export async function changePersonStatus(
  id: UUID,
  status: PersonStatus
): Promise<void> {

  await personService.changeStatus(
    id,
    status
  );

  revalidatePath("/personas");
}

/**
 * Total de personas.
 */
export async function countPersons(): Promise<number> {
  return await personService.count();
}