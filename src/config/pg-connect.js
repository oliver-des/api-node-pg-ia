import 'dotenv/config'
import { Pool } from 'pg'

// Si existe DATABASE_URL (Supabase/Render) se usa esa conexión con SSL.
// Si no, se mantiene la configuración local por variables sueltas.
export const pool = process.env.DATABASE_URL
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.PGSSL === 'false' ? false : { rejectUnauthorized: false },
        max: Number(process.env.PG_POOL_MAX ?? 10)
    })
    : new Pool({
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