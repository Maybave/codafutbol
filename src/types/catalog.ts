/**
 * ============================================================
 * CODAFUTBOL
 * Catalog Types
 * Versión 2.0
 * ============================================================
 */

import { BaseEntity, UUID } from "./common";

/**
 * Catálogo base.
 * Todos los catálogos del sistema heredan esta estructura.
 */
export interface Catalog extends BaseEntity {
  /**
   * Código interno.
   */
  code: string;

  /**
   * Nombre.
   */
  name: string;

  /**
   * Descripción.
   */
  description: string | null;

  /**
   * Orden de visualización.
   */
  sort_order: number;
}

/**
 * Tipo de documento.
 */
export interface DocumentType extends Catalog {}

/**
 * Grupo sanguíneo.
 */
export interface BloodType extends Catalog {}

/**
 * Nivel educativo.
 */
export interface EducationLevel extends Catalog {}

/**
 * País.
 */
export interface Country extends Catalog {
  iso2: string;
  iso3: string;
}

/**
 * Departamento.
 */
export interface Department extends Catalog {
  country_id: UUID;
}

/**
 * Municipio.
 */
export interface Municipality extends Catalog {
  department_id: UUID;
}
