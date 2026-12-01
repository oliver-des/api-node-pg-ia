import express from "express"
import helmet from "helmet"
import cors from "cors"
import 'dotenv/config'

import routerServicios  from './routes/serviciosRoutes.js'
import routerProductos from "./routes/productosRoutes.js"

const app = express()
// Añadimos capa de seguridad extra, con las opciones predefinidas por helmet
app.use(helmet())

const port = process.env.PORT || 3000


//-----------------------------CORS-----------------------------
// Lista de orígenes permitidos, separados por comas en la variable CORS_ORIGINS.
// Si no se define, solo se permite el frontend local de Vite.
const origenesPermitidos = (process.env.CORS_ORIGINS ?? "http://localhost:5173")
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



//Poner al servidor a la escucha del puerto.
app.listen(port, () => {
  console.log(`Servidor escuchando en ${port}`);
});
