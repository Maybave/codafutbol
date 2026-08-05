-- ===========================================================
-- CODAFUTBOL
-- Migración 0004
-- Tabla: person_contacts
-- ===========================================================

create table if not exists person_contacts (

    id uuid primary key default gen_random_uuid(),

    person_id uuid not null,

    email varchar(150),

    mobile_phone varchar(20) not null,

    phone varchar(20),

    address text,

    country_id integer not null,

    department_id integer not null,

    municipality_id integer not null,

    postal_code varchar(20),

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now(),

    constraint fk_contact_person
        foreign key (person_id)
        references persons(id)
        on delete cascade,

    constraint fk_contact_country
        foreign key (country_id)
        references countries(id),

    constraint fk_contact_department
        foreign key (department_id)
        references departments(id),

    constraint fk_contact_municipality
        foreign key (municipality_id)
        references municipalities(id)

);

create unique index idx_person_contact
on person_contacts(person_id);