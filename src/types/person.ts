/**
 * ============================================================
 * CODAFUTBOL
 * Person Types
 * ============================================================
 */

import { BaseEntity, UUID } from "./common";

/**
 * Sexo.
 */
export type Gender =
  | "MALE"
  | "FEMALE"
  | "OTHER";

/**
 * Estado de una persona.
 */
export type PersonStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "SUSPENDED"
  | "RETIRED"
  | "DECEASED";

export interface Person extends BaseEntity {

  association_id: UUID;

  document_type_id: UUID;

  document_number: string;

  first_name: string;

  middle_name: string | null;

  last_name: string;

  second_last_name: string | null;

  full_name: string;

  birth_date: string;

  gender: Gender;

  blood_type_id: UUID | null;

  education_level_id: UUID | null;

  nationality_country_id: UUID;

  department_id: UUID | null;

  municipality_id: UUID | null;

  address: string | null;

  occupation: string | null;

  observations: string | null;

  status: PersonStatus;
}