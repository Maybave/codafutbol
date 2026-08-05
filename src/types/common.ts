/**
 * ============================================================
 * CODAFUTBOL
 * Tipos comunes del sistema
 * ============================================================
 */

export type UUID = string;

export type ISODate = string;

export type ISODateTime = string;

export interface BaseEntity {
  id: UUID;

  created_at: ISODateTime;

  updated_at: ISODateTime;

  created_by?: UUID | null;

  updated_by?: UUID | null;

  is_active: boolean;
}

export interface PaginationParams {
  page: number;

  pageSize: number;
}

export interface PaginatedResult<T> {
  data: T[];

  total: number;

  page: number;

  pageSize: number;

  totalPages: number;
}

export interface RepositoryResponse<T> {
  data: T | null;

  error: string | null;
}

export interface SelectOption<T = string> {
  value: T;

  label: string;
}