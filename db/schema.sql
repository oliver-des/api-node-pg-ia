-- Esquema de la API Node + PostgreSQL.
-- Ejecutar en Supabase (SQL Editor) o con:
--   psql "<DATABASE_URL>" -f db/schema.sql

create table if not exists servicios (
  id serial primary key,
  servicio text not null,
  descripcion text
);

create table if not exists productos (
  id serial primary key,
  producto text not null,
  descripcion text
);
