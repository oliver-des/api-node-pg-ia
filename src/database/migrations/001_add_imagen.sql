-- Añade soporte de imagen única a productos y servicios.
-- imagen: URL pública (secure_url) en Cloudinary.
-- imagen_public_id: identificador del asset para poder reemplazarlo o borrarlo.

ALTER TABLE productos
  ADD COLUMN IF NOT EXISTS imagen TEXT,
  ADD COLUMN IF NOT EXISTS imagen_public_id TEXT;

ALTER TABLE servicios
  ADD COLUMN IF NOT EXISTS imagen TEXT,
  ADD COLUMN IF NOT EXISTS imagen_public_id TEXT;
