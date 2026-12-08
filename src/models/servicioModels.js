//Importamos la instancia de la clase Pool la conexion a la base de datos 
import { pool } from '../config/pg-connect.js'
//Importamos las querys de serviciso
import { serviciosQueries } from '../bbdd/consultas.js'

/**
 * Acceso a datos de la tabla `servicios`.
 * @namespace ServicioModel
 */
const ServicioModel = {
    /**
     * Devuelve todos los servicios.
     * @async
     * @function getAllServices
     * @returns {Promise<Array<object>>} Filas de la tabla `servicios`.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
    async getAllServices() {
        try {
            // Obtener el texto SQL de la consulta/query.
            const query = serviciosQueries.recibirServicios
            // Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query)

            //.rows es la propiedad que contendrá la fila completa
            return result.rows

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }
    },

    /**
     * Devuelve un servicio por su identificador.
     * @async
     * @function getAServiceById
     * @param {number|string} id - Identificador del servicio.
     * @returns {Promise<object|undefined>} El servicio o `undefined` si no existe.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
    async getAServiceById(id) {
        try {
            // Obtener el texto SQL de la consulta/query.
            const query = serviciosQueries.recibirServicioPorId
            // Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query, [id])

            return result.rows[0]


        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }
    },

    /**
     * Inserta un servicio nuevo.
     * @async
     * @function createAService
     * @param {string} servicio - Nombre del servicio.
     * @param {string|null} [descripcion] - Descripción opcional.
     * @param {string|null} [imagen] - URL de la imagen en Cloudinary.
     * @param {string|null} [imagenPublicId] - `public_id` del asset en Cloudinary.
     * @returns {Promise<object>} La fila insertada.
     * @throws {Error} Si la inserción falla.
     */
    async createAService(servicio, descripcion, imagen = null, imagenPublicId = null) {
        try {
            //Obtener el texto SQL de la query
            const query = serviciosQueries.crearServicio
            const values= [servicio, descripcion, imagen, imagenPublicId]
            
            //Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query, values)

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }

    },

    /**
     * Actualiza un servicio. Los campos nulos conservan su valor (`COALESCE`).
     * @async
     * @function updateAServiceById
     * @param {string|null} servicio - Nuevo nombre del servicio.
     * @param {string|null} descripcion - Nueva descripción.
     * @param {string|null} imagen - Nueva URL de imagen (null conserva la actual).
     * @param {string|null} imagenPublicId - Nuevo `public_id` (null conserva el actual).
     * @param {number|string} id - Identificador del servicio a modificar.
     * @returns {Promise<object|undefined>} El servicio actualizado o `undefined` si no existe.
     * @throws {Error} Si la actualización falla.
     */
    async updateAServiceById(servicio, descripcion, imagen, imagenPublicId, id) {
        try {
            //Recoger el texto SQL de la query
            const query = serviciosQueries.modificarServicioById
            //Ejecutar la query en Postgres
            const result = await pool.query(query, [servicio, descripcion, imagen, imagenPublicId, id])

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
            
        }
    },

    /**
     * Elimina un servicio por su identificador.
     * @async
     * @function deleteAServiceById
     * @param {number|string} id - Identificador del servicio.
     * @returns {Promise<object|undefined>} La fila eliminada o `undefined` si no existía.
     * @throws {Error} Si la eliminación falla.
     */
    async deleteAServiceById(id) {
        try {
            //Recogemos el texto SQL de la query
            const query = serviciosQueries.eliminarServicioByID
            //Ejecutamos la query en Postgres
            const result = await pool.query(query, [id])

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }
    }
}

export default ServicioModel
