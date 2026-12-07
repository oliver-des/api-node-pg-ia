//Importamos la instancia de la clase Pool la conexion a la base de datos 
import { pool } from "../config/pg-connect.js";
//Importamos las querys de authentication
import { authQueries } from "../bbdd/consultas.js";


//Encontrar usuario por email
export const findUserByEmail = async (email) => {
    try {
        // Obtener el texto SQL de la consulta/query.
        const query = authQueries.buscarUserPorEmail
        const values = [email]

        //Ejecuta la consulta en PostgreSQL.
        const result = await pool.query(query, values)
        return result.rows[0]

    } catch (error) {
        //mandamos el error al catch del controlador
        throw error
    }
}


//Crear nuevo usuario
export const createNewUser = async ({ name, email, password, role = 'user' }) => {

    try {
        // Obtener el texto SQL de la consulta/query.
        const query = authQueries.crearUser
        const values = [name, email, password, role];

        //Ejecuta la consulta en PostgreSQL.
        const result = await pool.query(query, values);

        return result.rows[0]

    } catch (error) {
        //mandamos el error al catch del controlador
        throw error
    }

}


//Recibir todos los usuarios (perfiles)
export const findAllUsers = async () => {
    try {
        // Obtener el texto SQL de la consulta/query.
        const query = authQueries.recibirUsers

        //Ejecuta la consulta en PostgreSQL.
        const result = await pool.query(query)

        // Devolvemos TODAS las filas, no solo la primera.
        return result.rows

    } catch (error) {
        //mandamos el error al catch del controlador
        throw error
    }
}