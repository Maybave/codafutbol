# CODAFUTBOL

# Tabla: persons

Versión: 1.0

Estado: Diseño

---

# Objetivo

La tabla `persons` almacena la información principal de todas las personas que pertenecen a una asociación.

Esta tabla representa la identidad de la persona y constituye el núcleo del sistema.

No almacena información histórica, archivos, contactos múltiples ni documentos digitalizados; estos se gestionan en tablas independientes.

---

# Responsabilidades

La tabla debe almacenar únicamente información propia e inmutable (o de baja frecuencia de cambio) de la persona.

Ejemplos:

- Identificación
- Nombre
- Fecha de nacimiento
- Sexo
- Nacionalidad
- Estado

No debe almacenar:

- Historial
- Archivos
- Fotografías
- Contactos de emergencia
- Múltiples teléfonos
- Documentos escaneados

---

# Relaciones

persons

├── person_contacts

├── person_emergency_contacts

├── person_documents

├── person_files

└── person_history

---

# Reglas de negocio

## RN-001

Cada persona pertenece a una única asociación.

---

## RN-002

El número de documento debe ser único dentro del sistema.

---

## RN-003

No se elimina físicamente una persona.

Solo cambia su estado.

---

## RN-004

Toda persona debe tener un estado válido.

---

## RN-005

Toda persona debe tener un tipo de documento válido.

---

## RN-006

Toda persona debe pertenecer a un país.

---

# Pendiente

En la siguiente revisión se documentarán:

- Todas las columnas.
- Tipos de datos.
- Restricciones.
- Índices.
- Claves foráneas.
---

# Estructura propuesta

| Campo | Tipo PostgreSQL | Nulo | PK | FK | Índice | Descripción |
|--------|-----------------|------|----|----|---------|-------------|
| id | UUID | No | Sí | No | Sí | Identificador único de la persona. |
| association_id | UUID | No | No | Sí | Sí | Asociación a la que pertenece. |
| document_type_id | UUID | No | No | Sí | Sí | Tipo de documento. |
| document_number | VARCHAR(30) | No | No | No | Sí (UNIQUE) | Número de documento. |
| first_name | VARCHAR(100) | No | No | No | Sí | Primer nombre. |
| middle_name | VARCHAR(100) | Sí | No | No | No | Segundo nombre. |
| last_name | VARCHAR(100) | No | No | No | Sí | Primer apellido. |
| second_last_name | VARCHAR(100) | Sí | No | No | No | Segundo apellido. |
| full_name | VARCHAR(250) | No | No | No | Sí | Nombre completo para búsquedas. |
| birth_date | DATE | No | No | No | No | Fecha de nacimiento. |
| gender_id | UUID | No | No | Sí | No | Sexo registrado. |
| blood_type_id | UUID | Sí | No | Sí | No | Grupo sanguíneo. |
| education_level_id | UUID | Sí | No | Sí | No | Nivel educativo. |
| nationality_country_id | UUID | No | No | Sí | No | Nacionalidad. |
| department_id | UUID | Sí | No | Sí | No | Departamento de residencia. |
| municipality_id | UUID | Sí | No | Sí | No | Municipio de residencia. |
| address | TEXT | Sí | No | No | No | Dirección de residencia. |
| occupation | VARCHAR(150) | Sí | No | No | No | Ocupación. |
| observations | TEXT | Sí | No | No | No | Observaciones generales. |
| status_id | UUID | No | No | Sí | Sí | Estado actual de la persona. |
| created_at | TIMESTAMPTZ | No | No | No | No | Fecha de creación. |
| updated_at | TIMESTAMPTZ | No | No | No | No | Fecha de última actualización. |