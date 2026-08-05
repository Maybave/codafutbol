/**
 * ============================================================
 * CODAFUTBOL
 * Association Types
 * Versión 1.0
 * ============================================================
 */

import { BaseEntity, UUID } from "./common";

/**
 * Tipo de organización.
 */
export type AssociationType =
  | "association"
  | "commission"
  | "league"
  | "federation";

/**
 * Estado de la organización.
 */
export type AssociationStatus =
  | "active"
  | "inactive"
  | "suspended";

/**
 * Asociación principal.
 */
export interface Association extends BaseEntity {
  /**
   * Nombre oficial.
   */
  name: string;

  /**
   * Nombre corto.
   */
  short_name: string;

  /**
   * Tipo de organización.
   */
  type: AssociationType;

  /**
   * Número de identificación (NIT si aplica).
   */
  tax_id: string | null;

  /**
   * Departamento.
   */
  department_id: UUID;

  /**
   * Municipio.
   */
  municipality_id: UUID;

  /**
   * Dirección.
   */
  address: string | null;

  /**
   * Teléfono.
   */
  phone: string | null;

  /**
   * Correo institucional.
   */
  email: string | null;

  /**
   * Sitio web.
   */
  website: string | null;

  /**
   * Presidente.
   */
  president_person_id: UUID | null;

  /**
   * Director o presidente de la comisión arbitral.
   */
  referee_director_person_id: UUID | null;

  /**
   * Estado de la organización.
   */
  status: AssociationStatus;
}