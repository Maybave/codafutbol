-- ===========================================================
-- CODAFUTBOL
-- Migración 0007
-- Documentos de personas
-- ===========================================================

create table if not exists person_documents (

    id uuid primary key default gen_random_uuid(),

    person_id uuid not null,

    category_id smallint not null,

    file_name varchar(255) not null,

    original_name varchar(255) not null,

    file_extension varchar(20),

    mime_type varchar(100),

    file_size bigint,

    storage_path text not null,

    issue_date date,

    expiration_date date,

    observations text,

    active boolean not null default true,

    uploaded_at timestamptz not null default now(),

    uploaded_by uuid,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now(),

    constraint fk_document_person
        foreign key (person_id)
        references persons(id)
        on delete cascade,

    constraint fk_document_category
        foreign key (category_id)
        references document_categories(id)

);

create index idx_document_person
on person_documents(person_id);

create index idx_document_category
on person_documents(category_id);