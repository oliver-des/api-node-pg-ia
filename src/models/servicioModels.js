//Importamos la instancia de la clase Pool la conexion a la base de datos 
import { pool } from '../config/pg-connect.js'
//Importamos las querys de serviciso
import { serviciosQueries } from '../bbdd/consultas.js'

const ServicioModel = {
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

    async createAService(servicio, descripcion) {
        try {
            //Obtener el texto SQL de la query
            const query = serviciosQueries.crearServicio
            const values= [servicio, descripcion]
            
            //Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query, values)

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }

    },

    async updateAServiceById(servicio, descripcion, id) {
        try {
            //Recoger el texto SQL de la query
            const query = serviciosQueries.modificarServicioById
            //Ejecutar la query en Postgres
            const result = await pool.query(query, [servicio, descripcion, id])

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
            
        }
    },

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
