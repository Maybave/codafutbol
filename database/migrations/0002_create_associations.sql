-- ===========================================================
-- CODAFUTBOL
-- Migración 0002
-- Tabla: associations
-- ===========================================================

create table if not exists associations (

    id uuid primary key default gen_random_uuid(),

    name varchar(200) not null,

    short_name varchar(100),

    acronym varchar(20),

    nit varchar(30),

    email varchar(150),

    phone varchar(30),

    website varchar(200),

    logo_url text,

    active boolean not null default true,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now()

);

create unique index idx_association_name
on associations(name);