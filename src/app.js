import express from "express"
import helmet from "helmet"
import cors from "cors"
import cookieParser from "cookie-parser" 
import 'dotenv/config'

import swaggerUi from 'swagger-ui-express'
import { spec, swaggerUiOptions } from './docs/swagger.js'

import routerServicios  from './routes/serviciosRoutes.js'
import routerProductos from "./routes/productosRoutes.js"
import { routerAuth } from "./routes/authRoutes.js"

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
// Lista blanca de orígenes exactos, separados por comas en CORS_ORIGINS.
// Si no se define, se permiten el frontend local de Vite y el propio servidor.
const origenesPermitidos = (process.env.CORS_ORIGINS ?? "http://localhost:5173,http://localhost:3001")
  .split(",")
  .map((origen) => origen.trim().replace(/\/$/, "")) // normaliza: sin barra final
  .filter(Boolean)

// En desarrollo se acepta cualquier http://localhost:PUERTO para no romper
// el front si Vite cambia de puerto. En producción NO se aplica.
const regexLocalDev = process.env.NODE_ENV === "production"
  ? null
  : /^http:\/\/(localhost|127\.0\.0\.1):\d+$/

// Opcional: patrón para previews del front desplegado (Vercel/Netlify por PR).
const regexOrigen = process.env.CORS_ORIGIN_REGEX
  ? new RegExp(process.env.CORS_ORIGIN_REGEX)
  : null

// Salvaguarda: con credenciales, un comodín anularía la lista blanca.
if (origenesPermitidos.includes("*")) {
  throw new Error("CORS_ORIGINS no puede contener '*' cuando credentials=true")
}

const origenPermitido = (origin) =>
  origenesPermitidos.includes(origin) ||
  (regexLocalDev?.test(origin) ?? false) ||
  (regexOrigen?.test(origin) ?? false)

// Middleware CORS. Debe ir antes de las rutas para responder también
// a las peticiones preflight (OPTIONS) que envía el navegador.
// Autenticación con cookies/sesión => credentials: true y origen exacto.
app.use(cors({
  origin: (origin, callback) => {
    // Peticiones sin cabecera Origin (curl, Postman, health checks) no son CORS.
    if (!origin) return callback(null, true)
    // Origen no permitido: no se envía la cabecera y el navegador bloquea la respuesta.
    if (!origenPermitido(origin)) {
      console.warn(`CORS: origen no permitido -> ${origin}`)
      return callback(null, false)
    }
    return callback(null, true)
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204
}))


// Middlewares integrados en Express (equivalentes a body-parser)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rellena req.cookies con las cookies de la petición.
app.use(cookieParser()); 



//-----------------------------MIDDLEWARE-----------------------------
//RUTAS SERVICIOS.
app.use("/api/v1/servicios", routerServicios);

//RUTAS PRODUCTOS.
app.use("/api/v1/productos", routerProductos);

//RUTAS AUTHENTICATION.
app.use("/api/v1/auth", routerAuth)


//-----------------------------DOCUMENTACIÓN-----------------------------
// Contrato OpenAPI en crudo (útil para clientes y generadores de código).
app.get('/api-docs.json', (req, res) => res.json(spec));

// Interfaz interactiva de Swagger UI.
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec, swaggerUiOptions));



//Poner al servidor a la escucha del puerto.
app.listen(port, () => {
  console.log(`Servidor escuchando en ${port}`);
});
