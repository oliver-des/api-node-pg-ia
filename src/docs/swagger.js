import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

// Ruta absoluta al contrato OpenAPI, independiente del directorio de trabajo.
const openapiPath = fileURLToPath(new URL('./openapi.yaml', import.meta.url))

// Contrato OpenAPI 3.0.3 parseado una sola vez al arrancar.
export const spec = parse(readFileSync(openapiPath, 'utf8'))

if (!spec || typeof spec !== 'object' || !spec.openapi || !spec.paths) {
  throw new Error(`El contrato OpenAPI no es válido: ${openapiPath}`)
}

// Opciones de la interfaz de Swagger UI. Solo el título: el resto de valores
// por defecto de Swagger UI ya son adecuados para esta API.
export const swaggerUiOptions = {
  customSiteTitle: 'API Node + PostgreSQL · Documentación'
}
