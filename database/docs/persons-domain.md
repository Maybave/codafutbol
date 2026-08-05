# CODAFUTBOL

# Dominio Personas

Versión: 1.0

Estado: En construcción

---

# Objetivo

Administrar toda la información relacionada con las personas que pertenecen a una asociación arbitral.

Una Persona puede representar:

- Aspirante
- Árbitro
- Árbitra
- Instructor
- Preparador físico
- Secretario
- Presidente
- Comisión disciplinaria
- Administrativo
- Apoyo

La Persona es el núcleo del sistema.

Todos los demás módulos dependen de este dominio.

---

# Tablas

## Catálogos

- document_types
- genders
- blood_types
- education_levels
- person_statuses
- document_categories
- countries
- departments
- municipalities

---

## Organización

- associations

---

## Personas

- persons

---

## Contacto

- person_contacts

- person_emergency_contacts

---

## Documentación

- person_documents

- person_files

---

## Historial

- person_history

---

# Relaciones

associations

↓

persons

↓

person_contacts

↓

person_emergency_contacts

↓

person_documents

↓

person_files

↓

person_history
---

# Decisiones de Arquitectura

## 2026-08-03

### Decisión 001

Se adopta un desarrollo basado en dominios.

El dominio Personas será construido y validado completamente antes de iniciar el desarrollo de otros dominios como Usuarios, Designaciones, Entrenamientos o Asistencia.

### Objetivos

- Evitar modificaciones estructurales posteriores.
- Garantizar la integridad del modelo de datos.
- Mantener una arquitectura escalable.
- Reducir deuda técnica.

### Regla de desarrollo

Toda nueva funcionalidad deberá seguir el siguiente flujo:

1. Diseño funcional.
2. Documentación.
3. Revisión de arquitectura.
4. Migración SQL.
5. Datos iniciales (Seed).
6. Integración Backend.
7. Integración Frontend.
8. Pruebas.
