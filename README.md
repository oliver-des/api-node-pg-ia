# API Node + PostgreSQL

API REST con **Express 5** y **PostgreSQL** para la gestión de **servicios** y **productos**.

## Stack

- Node.js (ESM, `"type": "module"`)
- Express 5
- PostgreSQL (`pg`)
- `helmet` + `cors`
- `dotenv`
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
```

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
├── app.js                  # arranque, middlewares, rutas y documentación
├── config/pg-connect.js    # Pool de PostgreSQL
├── bbdd/consultas.js       # SQL organizado por recurso
├── docs/
│   ├── openapi.yaml        # contrato OpenAPI 3.0.3 (fuente de Swagger UI)
│   └── swagger.js          # carga el YAML y expone spec + opciones de la UI
├── routes/                 # definición de rutas
├── controllers/            # manejo de req/res y códigos HTTP
└── models/                 # acceso a datos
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
