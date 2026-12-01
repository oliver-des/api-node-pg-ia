//Importamos los models de productos.
import ProductoModel from "../models/productoModels.js";

//----------------------------- CONTROLLERS PRODUCTOS -----------------------------

/**
 * Obtiene todos los productos de la base de datos.
 * @async
 * @function recibirProductos
 * @param {Object} req
 * @param {Object} res
 * @returns {Promise<void>} Responde 200 con la lista, 404 si está vacía o 500 si falla la consulta.
 */
export const recibirProductos = async (req, res) => {

  try {
    //llamar a la bbdd 
    //Almacenamos en variable data el resultado de la funcion. 
    const data = await ProductoModel.getAllProducts()

    if(data.length === 0) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontraron productos.'
      })
    }

    res.status(200).json({
      ok: true,
      msg: 'Recibiendo productos......',
      data
    });

  } catch (error) {
    // console.log(error)
    return res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    });
  }

};



/**
 * Obtiene un producto por su identificador.
 * @async
 * @function recibirProductoPorId
 * @param {Object} req - `req.params.id` es el id del producto.
 * @param {Object} res
 * @returns {Promise<void>} Responde 200 con el producto, 404 si no existe o 500 si falla la consulta.
 */
export const recibirProductoPorId = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger id
    const id = req.params.id

    //Almacenamos en variable data el resultado de la funcion. 
    const data = await ProductoModel.getAProductById(id)

    if(!data) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningún producto con ese id.'
      })
    }


    res.status(200).json({
      ok: true,
      msg: 'Recibiendo un producto por su ID......',
      data
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    });
  }

};


/**
 * Modifica un producto por su identificador.
 * Los campos omitidos en el body conservan su valor actual.
 * @async
 * @function modificarProductoById
 * @param {Object} req - Body `{ producto?: string, descripcion?: string }`.
 * @param {Object} res
 * @returns {Promise<void>} Responde 201 con el producto actualizado, 404 si no existe o 500 si falla.
 */
export const modificarProductoById = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger id
    const id = req.params.id
    //Recoger producto y descripcion
    const {producto, descripcion} = req.body

    //Almacenar en variable data el resultado de la funcion
    const data = await ProductoModel.updateAProductById(producto, descripcion, id)

    if(!data) {
      return res.status(404).json({
        ok:false,
        msg: 'No se encontró ningún producto con ese id.'
      })
    }

    res.status(201).json({
      ok: true,
     msg: 'Modificando o actualizando un producto por su ID......',
     data
  });

  } catch (error) {
    console.error(error)
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.'
    });
  }

};


/**
 * Elimina un producto por su identificador.
 * @async
 * @function eliminarProductoByID
 * @param {Object} req - `req.params.id` es el id del producto.
 * @param {Object} res
 * @returns {Promise<void>} Responde 200 si existía, 404 si no existe o 500 si falla la operación.
 */
export const eliminarProductoByID = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger el id
    const id = req.params.id

    //Almacenamos en variable data el resultado de la funcion.
    const data = await ProductoModel.deleteAProductById(id)

    //Si no se devolvió ninguna fila, el id no existía.
    if (!data) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningún producto con ese id.'
      })
    }

    res.status(200/*204*/).json({
      ok: true,
      msg: 'Producto eliminado......'
  });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.'
    })
  }
 
};


/**
 * Crea un producto nuevo.
 * Si no se envía `descripcion`, se guarda "Sin descripcion.".
 * @async
 * @function crearProducto
 * @param {Object} req - Body `{ producto: string, descripcion?: string }`.
 * @param {Object} res
 * @returns {Promise<void>} Responde 201 con el producto creado o 500 si falla la inserción.
 */
export const crearProducto = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger el producto y la descripcion
    const {producto, descripcion} = req.body
    //Si al crear no ponemos descripcion
    const descripcionFinal = descripcion ?? "Sin descripcion."

    //Almacenamos en variable data el resultado de la funcion.
    const data = await ProductoModel.createAProduct(producto, descripcionFinal) 

    res.status(201).json({
      ok: true,
      msg: 'producto creado.....',
      data
  });
  } catch (error) {
      console.error(error)
     res.status(500).json({
        ok: false,
        msg: 'Error de servidor.'
    })
  }
  
};
