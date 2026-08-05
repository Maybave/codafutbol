-- ===========================================================
-- CODAFUTBOL
-- Migración 0003
-- Tabla: persons
-- ===========================================================

create table if not exists persons (

    id uuid primary key default gen_random_uuid(),

    association_id uuid not null,

    document_type_id smallint not null,

    document_number varchar(30) not null,

    first_name varchar(80) not null,

    middle_name varchar(80),

    last_name varchar(80) not null,

    second_last_name varchar(80),

    gender_id smallint not null,

    birth_date date not null,

    nationality_id integer not null,

    blood_type_id smallint,

    education_level_id smallint,

    status_id smallint not null,

    blocked_at timestamptz,

    blocked_reason text,

    blocked_by uuid,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now(),

    constraint uq_person_document
        unique(document_type_id, document_number),

    constraint fk_person_association
        foreign key (association_id)
        references associations(id),

    constraint fk_person_document_type
        foreign key (document_type_id)
        references document_types(id),

    constraint fk_person_gender
        foreign key (gender_id)
        references genders(id),

    constraint fk_person_country
        foreign key (nationality_id)
        references countries(id),

    constraint fk_person_blood
        foreign key (blood_type_id)
        references blood_types(id),

    constraint fk_person_education
        foreign key (education_level_id)
        references education_levels(id),

    constraint fk_person_status
        foreign key (status_id)
        references person_statuses(id)

);

create index idx_person_association
on persons(association_id);

create index idx_person_lastname
on persons(last_name);

create index idx_person_status
on persons(status_id);