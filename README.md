# API Node + PostgreSQL

API REST con **Express 5** y **PostgreSQL** para la gestión de **servicios** y **productos**.

## Stack

- Node.js (ESM, `"type": "module"`)
- Express 5
- PostgreSQL (`pg`)
- `helmet` + `cors`
- `dotenv`
- Subida de imágenes: **multer** (memoria) + **Cloudinary**
- Documentación: **Swagger UI** + `yaml` (OpenAPI 3.0.3) y **JSDoc** (HTML)

## Requisitos

- Node.js 20 o superior
- pnpm 12 (el proyecto usa `pnpm@12.21.0`)
- Una base de datos PostgreSQL con las tablas `users`, `servicios` y `productos`
  (ver `src/database/schema.sql`)

## Instalación

```bash
pnpm install
```

## Variables de entorno

Copia `.env.template` a `.env` y ajusta los valores:

```env
PORT=3001

# Base de datos (prefijo DB_ obligatorio)
DB_USER='postgres'
DB_HOST='127.0.0.1'
DB_NAME='api-node-pg'
DB_PASSWORD='cambiar_password'
DB_PORT=5432
DB_SSL=false

# CORS (orígenes exactos, separados por comas; sin '*')
CORS_ORIGINS=http://localhost:5173,http://localhost:3001
# Opcional: regex para previews desplegados (Vercel/Netlify)
CORS_ORIGIN_REGEX=

# Firma de los JWT (usa un valor largo y aleatorio)
SECRET_KEY='cambiar_secret_key'

# development | production
NODE_ENV=development

# Cloudinary (subida de imágenes)
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
CLOUDINARY_FOLDER=api-node-pg-ia
```

> El prefijo `DB_` es intencionado: en Linux (por ejemplo Render) ya existen
> `USER`, `HOST` y `PASSWORD` en el entorno y `dotenv` no las sobrescribe.

Las imágenes se suben a Cloudinary dentro de `CLOUDINARY_FOLDER/productos` y
`CLOUDINARY_FOLDER/servicios`. Si faltan las credenciales `CLOUDINARY_*`, el
servidor falla al arrancar con un mensaje indicando cuáles faltan.

## Ejecución

```bash
pnpm dev    # con recarga automática (nodemon)
pnpm start  # modo normal
```

## Endpoints

Prefijo: `/api/v1`. `servicios` y `productos` exponen el mismo CRUD.

Roles: `user` puede listar; `admin` puede además consultar por ID, crear,
modificar, eliminar y listar usuarios. La autenticación acepta dos vías: la
cabecera `Authorization: Bearer <token>` o la cookie `token` (`httpOnly`,
1 hora) que establecen el login y el registro. Si el front consume la API
desde otro origen debe enviar `credentials: 'include'`.

| Método | Ruta | Rol | Descripción |
| --- | --- | --- | --- |
| POST | `/api/v1/auth/registro` | público | Registra un usuario y devuelve token |
| POST | `/api/v1/auth/login` | público | Inicia sesión y devuelve token |
| GET | `/api/v1/auth/renew` | autenticado | Renueva el token |
| GET | `/api/v1/auth/users` | admin | Lista los usuarios registrados |
| GET | `/api/v1/servicios` | user, admin | Lista todos los servicios |
| GET | `/api/v1/servicios/:id` | admin | Obtiene un servicio por ID |
| POST | `/api/v1/servicios` | admin | Crea un servicio |
| PUT | `/api/v1/servicios/:id` | admin | Modifica un servicio |
| DELETE | `/api/v1/servicios/:id` | admin | Elimina un servicio |
| GET | `/api/v1/productos` | user, admin | Lista todos los productos |
| GET | `/api/v1/productos/:id` | admin | Obtiene un producto por ID |
| POST | `/api/v1/productos` | admin | Crea un producto |
| PUT | `/api/v1/productos/:id` | admin | Modifica un producto |
| DELETE | `/api/v1/productos/:id` | admin | Elimina un producto |

Ejemplo de login y uso del token:

```bash
TOKEN=$(curl -s -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"123456"}' \
  | node -pe "JSON.parse(require('fs').readFileSync(0)).token")

curl http://localhost:3001/api/v1/servicios \
  -H "Authorization: Bearer $TOKEN"
```

## Subida de imágenes

`POST` y `PUT` de `productos` y `servicios` aceptan:

- `application/json` (comportamiento anterior, sin imagen).
- `multipart/form-data` con un archivo opcional en el campo **`imagen`**.

Restricciones:

- Formatos: **JPG, PNG o WEBP**.
- Tamaño máximo: **5 MB**.
- Un único archivo por petición.

La URL pública se guarda en la columna `imagen` y el identificador del asset en
`imagen_public_id`. Al reemplazar la imagen en un `PUT` o eliminar el registro,
el asset anterior se borra de Cloudinary (best-effort).

Ejemplo con `curl`:

```bash
curl -X POST http://localhost:3001/api/v1/productos \
  -H "Authorization: Bearer $TOKEN" \
  -F "producto=Portátil" \
  -F "descripcion=16 GB de RAM" \
  -F "imagen=@C:/ruta/portatil.jpg"
```

> **Base de datos:** antes de usar la subida de imágenes ejecuta
> `src/database/migrations/001_add_imagen.sql` para añadir las columnas
> `imagen` e `imagen_public_id` a `productos` y `servicios`.

## Documentación

### Swagger UI

Con el servidor arrancado:

- **UI interactiva:** <http://localhost:3001/api-docs>
- **Contrato OpenAPI (JSON):** <http://localhost:3001/api-docs.json>
- **Fuente del contrato:** [`src/docs/openapi.yaml`](src/docs/openapi.yaml)

El contrato usa la URL relativa `/api/v1`, así que funciona en cualquier puerto.

### JSDoc (HTML del código)

```bash
pnpm docs:build   # genera docs/index.html (ignorado por git)
pnpm docs:lint    # valida el contrato OpenAPI con Redocly
```

## Estructura

```
src/
├── app.js                       # arranque, middlewares, rutas y documentación
├── config/pg-connect.js         # Pool de PostgreSQL
├── config/cloudinary.js         # configuración del SDK de Cloudinary
├── bbdd/consultas.js            # SQL organizado por recurso
├── database/migrations/         # cambios de esquema (imágenes)
├── docs/
│   ├── openapi.yaml             # contrato OpenAPI 3.0.3 (fuente de Swagger UI)
│   └── swagger.js               # carga el YAML y expone spec + opciones de la UI
├── helpers/cloudinaryHelpers.js # subir/eliminar imágenes en Cloudinary
├── middlewares/upload.js        # multer (memoria) + normalización multipart
├── routes/                      # definición de rutas
├── controllers/                 # manejo de req/res y códigos HTTP
└── models/                      # acceso a datos
```

## Añadir o cambiar un endpoint

El contrato OpenAPI **no** se genera a partir del código, así que hay que mantenerlo sincronizado:

1. Definir la ruta en `src/routes/<recurso>Routes.js`.
2. Implementar el controlador en `src/controllers/` y el acceso a datos en `src/models/`.
3. Añadir o actualizar la operación correspondiente en `src/docs/openapi.yaml` (`paths`).
4. Si el recurso es nuevo, añadir sus schemas a `components.schemas`.
5. Ejecutar `pnpm docs:lint` y comprobar la operación en `/api-docs`.

## Scripts

| Script | Descripción |
| --- | --- |
| `pnpm dev` | Servidor con recarga automática |
| `pnpm start` | Servidor en modo normal |
| `pnpm docs:lint` | Valida `src/docs/openapi.yaml` |
| `pnpm docs:build` | Genera la documentación HTML con JSDoc en `docs/` |
