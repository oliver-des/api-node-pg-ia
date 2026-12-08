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
- Una base de datos PostgreSQL con las tablas `servicios` y `productos`

## Instalación

```bash
pnpm install
```

## Variables de entorno

Copia `.env.template` a `.env` y ajusta los valores:

```env
PORT=3001
USER='postgres'
HOST='127.0.0.1'
DATABASE='api-node-pg'
PASSWORD='cambiar_password'
BDPORT=5432
CORS_ORIGINS=http://localhost:5173

# Cloudinary (subida de imágenes)
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
CLOUDINARY_FOLDER=api-node-pg-ia
```

Las imágenes se suben a Cloudinary dentro de `CLOUDINARY_FOLDER/productos` y
`CLOUDINARY_FOLDER/servicios`. Si faltan las credenciales `CLOUDINARY_*`, el
servidor falla al arrancar con un mensaje indicando cuáles faltan.

## Ejecución

```bash
pnpm dev    # con recarga automática (nodemon)
pnpm start  # modo normal
```

## Endpoints

Prefijo: `/api/v1`. Todos los recursos exponen el mismo CRUD.

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/v1/servicios` | Lista todos los servicios |
| GET | `/api/v1/servicios/:id` | Obtiene un servicio por ID |
| POST | `/api/v1/servicios` | Crea un servicio |
| PUT | `/api/v1/servicios/:id` | Modifica un servicio |
| DELETE | `/api/v1/servicios/:id` | Elimina un servicio |
| GET | `/api/v1/productos` | Lista todos los productos |
| GET | `/api/v1/productos/:id` | Obtiene un producto por ID |
| POST | `/api/v1/productos` | Crea un producto |
| PUT | `/api/v1/productos/:id` | Modifica un producto |
| DELETE | `/api/v1/productos/:id` | Elimina un producto |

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
