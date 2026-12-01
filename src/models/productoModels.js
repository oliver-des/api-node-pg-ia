//Importamos la instancia de la clase Pool la conexion a la base de datos 
import { pool } from '../config/pg-connect.js'
//Importamos las querys de serviciso
import {productosQueries} from '../bbdd/consultas.js'

const ProductoModel = {
    async getAllProducts() {
        try {
            // Obtener el texto SQL de la consulta/query.
            const query = productosQueries.recibirProductos
            // Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query)

            //.rows es la propiedad que contendrá la fila completa
            return result.rows

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }
    },

    async getAProductById(id) {
        try {
            // Obtener el texto SQL de la consulta/query.
            const query = productosQueries.recibirProductoPorId
            // Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query, [id])

            return result.rows[0]


        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }
    },

    async createAProduct(producto, descripcion) {
        try {
            //Obtener el texto SQL de la query
            const query = productosQueries.crearProducto
            const values = [producto, descripcion]

            //Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query, values)

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }

    },

    async updateAProductById(producto, descripcion, id) {
        try {
            //Recoger el texto SQL de la query
            const query = productosQueries.modificarProductoById
            //Ejecutar la query en Postgres
            const result = await pool.query(query, [producto, descripcion, id])

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
            
        }
    },

    async deleteAProductById(id) {
        try {
            //Recogemos el texto SQL de la query
            const query = productosQueries.eliminarProductoByID
            //Ejecutamos la query en Postgres
            const result = await pool.query(query, [id])

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }
    }
}

export default ProductoModel
