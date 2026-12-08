import 'dotenv/config'
import { Pool } from 'pg'

// Nombres con prefijo DB_ a propósito: en Linux (Render) el sistema ya define
// USER, HOST o PASSWORD, y dotenv no sobrescribe variables existentes. Con
// process.env.USER el pool intentaría conectar como el usuario del sistema.
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    // Supabase exige SSL. En local (PostgreSQL sin SSL) pon DB_SSL=false.
    ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: false }
})

export { pool }

// async function probarConexion() {
//   try {
//     const res = await pool.query("SELECT NOW()");
//     console.log("Base de datos PostgreSQL conectada:", res.rows[0].now);
//   } catch (error) {
//     console.error("Error al conectar a PostgreSQL:", error);
//   }
// }

// probarConexion();
