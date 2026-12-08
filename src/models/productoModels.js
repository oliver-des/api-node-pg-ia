//Importamos la instancia de la clase Pool la conexion a la base de datos 
import { pool } from '../config/pg-connect.js'
//Importamos las querys de serviciso
import {productosQueries} from '../bbdd/consultas.js'

/**
 * Acceso a datos de la tabla `productos`.
 * @namespace ProductoModel
 */
const ProductoModel = {
    /**
     * Devuelve todos los productos.
     * @async
     * @function getAllProducts
     * @returns {Promise<Array<object>>} Filas de la tabla `productos`.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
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

    /**
     * Devuelve un producto por su identificador.
     * @async
     * @function getAProductById
     * @param {number|string} id - Identificador del producto.
     * @returns {Promise<object|undefined>} El producto o `undefined` si no existe.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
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

    /**
     * Inserta un producto nuevo.
     * @async
     * @function createAProduct
     * @param {string} producto - Nombre del producto.
     * @param {string|null} [descripcion] - Descripción opcional.
     * @param {string|null} [imagen] - URL de la imagen en Cloudinary.
     * @param {string|null} [imagenPublicId] - `public_id` del asset en Cloudinary.
     * @returns {Promise<object>} La fila insertada.
     * @throws {Error} Si la inserción falla.
     */
    async createAProduct(producto, descripcion, imagen = null, imagenPublicId = null) {
        try {
            //Obtener el texto SQL de la query
            const query = productosQueries.crearProducto
            const values = [producto, descripcion, imagen, imagenPublicId]

            //Ejecuta la consulta en PostgreSQL.
            const result = await pool.query(query, values)

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
        }

    },

    /**
     * Actualiza un producto. Los campos nulos conservan su valor (`COALESCE`).
     * @async
     * @function updateAProductById
     * @param {string|null} producto - Nuevo nombre del producto.
     * @param {string|null} descripcion - Nueva descripción.
     * @param {string|null} imagen - Nueva URL de imagen (null conserva la actual).
     * @param {string|null} imagenPublicId - Nuevo `public_id` (null conserva el actual).
     * @param {number|string} id - Identificador del producto a modificar.
     * @returns {Promise<object|undefined>} El producto actualizado o `undefined` si no existe.
     * @throws {Error} Si la actualización falla.
     */
    async updateAProductById(producto, descripcion, imagen, imagenPublicId, id) {
        try {
            //Recoger el texto SQL de la query
            const query = productosQueries.modificarProductoById
            //Ejecutar la query en Postgres
            const result = await pool.query(query, [producto, descripcion, imagen, imagenPublicId, id])

            return result.rows[0]

        } catch (error) {
            //mandamos el error al catch del controlador
            throw error
            
        }
    },

    /**
     * Elimina un producto por su identificador.
     * @async
     * @function deleteAProductById
     * @param {number|string} id - Identificador del producto.
     * @returns {Promise<object|undefined>} La fila eliminada o `undefined` si no existía.
     * @throws {Error} Si la eliminación falla.
     */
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
