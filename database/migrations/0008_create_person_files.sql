-- ===========================================================
-- CODAFUTBOL
-- Migración 0008
-- Tabla: person_files
-- ===========================================================

create table if not exists person_files (

    id uuid primary key default gen_random_uuid(),

    person_id uuid not null,

    file_type varchar(30) not null,

    file_name varchar(255) not null,

    original_name varchar(255) not null,

    file_extension varchar(20),

    mime_type varchar(100),

    file_size bigint,

    storage_path text not null,

    observations text,

    active boolean not null default true,

    uploaded_at timestamptz not null default now(),

    uploaded_by uuid,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now(),

    constraint fk_person_files_person
        foreign key (person_id)
        references persons(id)
        on delete cascade

);

create index idx_person_files_person
on person_files(person_id);