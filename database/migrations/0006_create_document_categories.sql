-- ===========================================================
-- CODAFUTBOL
-- Migración 0006
-- Categorías de documentos
-- ===========================================================

create table if not exists document_categories (

    id smallserial primary key,

    code varchar(30) not null unique,

    name varchar(100) not null,

    required boolean not null default false,

    active boolean not null default true

);