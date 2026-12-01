import express from "express"
import helmet from "helmet"
import cors from "cors"
import 'dotenv/config'

import swaggerUi from 'swagger-ui-express'
import { spec, swaggerUiOptions } from './docs/swagger.js'

import routerServicios  from './routes/serviciosRoutes.js'
import routerProductos from "./routes/productosRoutes.js"

const app = express()
// Añadimos capa de seguridad extra con helmet. Se mantienen las directivas
// por defecto y solo se relajan las necesarias para servir Swagger UI:
// - style-src 'unsafe-inline': el HTML de la UI incluye un bloque <style>.
// - img-src data:: la hoja de estilos usa imágenes embebidas como data URI.
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      "style-src": ["'self'", "'unsafe-inline'"],
      "img-src": ["'self'", "data:"]
    }
  }
}))

const port = process.env.PORT || 3000


//-----------------------------CORS-----------------------------
// Lista de orígenes permitidos, separados por comas en la variable CORS_ORIGINS.
// Si no se define, se permiten el frontend local de Vite y el propio servidor.
const origenesPermitidos = (process.env.CORS_ORIGINS ?? "http://localhost:5173,http://localhost:3001,http://localhost:9999")
  .split(",")
  .map((origen) => origen.trim())
  .filter(Boolean)

// Middleware CORS. Debe ir antes de las rutas para responder también
// a las peticiones preflight (OPTIONS) que envía el navegador.
// Autenticación por token en la cabecera Authorization: sin cookies ni sesiones.
app.use(cors({
  origin: (origin, callback) => {
    // Peticiones sin cabecera Origin (curl, Postman, health checks) no son CORS.
    if (!origin) return callback(null, true)
    // Origen no permitido: no se envía la cabecera y el navegador bloquea la respuesta.
    if (!origenesPermitidos.includes(origin)) {
      console.warn(`CORS: origen no permitido -> ${origin}`)
      return callback(null, false)
    }
    return callback(null, true)
  },
  credentials: false
}))


// Middlewares integrados en Express (equivalentes a body-parser)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



//-----------------------------MIDDLEWARE-----------------------------
//RUTAS SERVICIOS.
app.use("/api/v1/servicios", routerServicios);

//RUTAS PRODUCTOS.
app.use("/api/v1/productos", routerProductos);


//-----------------------------HEALTH CHECK-----------------------------
// Endpoint para el health check de Render.
app.get('/health', (req, res) => {
  res.status(200).json({ ok: true, msg: 'Servicio activo.' });
});


//-----------------------------DOCUMENTACIÓN-----------------------------
// Contrato OpenAPI en crudo (útil para clientes y generadores de código).
app.get('/api-docs.json', (req, res) => res.json(spec));

// Interfaz interactiva de Swagger UI.
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec, swaggerUiOptions));



//Poner al servidor a la escucha del puerto.
app.listen(port, () => {
  console.log(`Servidor escuchando en ${port}`);
});
