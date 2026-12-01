import 'dotenv/config'
import { Pool } from 'pg'

export const pool = new Pool({
    user: process.env.USER,
    host: process.env.HOST,
    database: process.env.DATABASE,
    password: process.env.PASSWORD,
    port: process.env.BDPORT
})

// async function probarConexion() {
//   try {
//     const res = await pool.query("SELECT NOW()");
//     console.log("Base de datos PostgreSQL local conectada:", res.rows[0].now);
//   } catch (error) {
//     console.error("Error al conectar a PostgreSQL:", error);
//   }
// }

// probarConexion();