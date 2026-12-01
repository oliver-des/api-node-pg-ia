//Importamos los models de productos.
import ProductoModel from "../models/productoModels.js";

//----------------------------- CONTROLLERS PRODUCTOS -----------------------------
//Controlador para recibir productos.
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



//Controlador para recibir un producto por su ID.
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


//Controlador para modificar un producto por su ID.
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


//Controlador para eliminar un producto por su ID.
export const eliminarProductoByID = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger el id
    const id = req.params.id

    //Almacenamos en variable data el resultado de la funcion.
    const data = ProductoModel.deleteAProductById(id)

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


//Controlador para crear un producto nuevo.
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
