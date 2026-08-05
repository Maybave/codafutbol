-- ===========================================================
-- CODAFUTBOL
-- Migración 0009
-- Tabla: person_history
-- ===========================================================

create table if not exists person_history (

    id uuid primary key default gen_random_uuid(),

    person_id uuid not null,

    action varchar(50) not null,

    previous_value text,

    new_value text,

    observations text,

    performed_by uuid,

    created_at timestamptz not null default now(),

    constraint fk_person_history_person
        foreign key (person_id)
        references persons(id)
        on delete cascade

);

create index idx_person_history_person
on person_history(person_id);

create index idx_person_history_date
on person_history(created_at);