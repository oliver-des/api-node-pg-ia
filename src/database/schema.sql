CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(150) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS public.servicios (
    id serial NOT NULL,
    servicio character varying(150) COLLATE pg_catalog."default" NOT NULL,
    descripcion text COLLATE pg_catalog."default" NOT NULL DEFAULT 'Sin descripción.'::text,
    imagen text COLLATE pg_catalog."default",
    imagen_public_id text COLLATE pg_catalog."default",
    CONSTRAINT servicios_pkey PRIMARY KEY (id)
);


CREATE TABLE IF NOT EXISTS public.productos (
    id serial NOT NULL,
    producto character varying(150) COLLATE pg_catalog."default" NOT NULL,
    descripcion text COLLATE pg_catalog."default" DEFAULT 'Sin descripción.'::text,
    imagen_public_id text COLLATE pg_catalog."default",
    imagen text COLLATE pg_catalog."default",
    CONSTRAINT productos_pkey PRIMARY KEY (id)
);
