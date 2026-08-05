-- ===========================================================
-- CODAFUTBOL
-- Migración 0005
-- Tabla: person_emergency_contacts
-- ===========================================================

create table if not exists person_emergency_contacts (

    id uuid primary key default gen_random_uuid(),

    person_id uuid not null,

    full_name varchar(150) not null,

    relationship varchar(80),

    mobile_phone varchar(20) not null,

    phone varchar(20),

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now(),

    constraint fk_emergency_person
        foreign key (person_id)
        references persons(id)
        on delete cascade

);

create unique index idx_person_emergency
on person_emergency_contacts(person_id);