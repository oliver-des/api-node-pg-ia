//Importamos los models de servicios.
import ServicioModel from "../models/servicioModels.js";

//----------------------------- CONTROLLERS SERVICIOS -----------------------------

/**
 * Obtiene todos los servicios de la base de datos.
 * @async
 * @function recibirServicios
 * @param {Object} req
 * @param {Object} res
 * @returns {Promise<void>} Responde 200 con la lista, 404 si está vacía o 500 si falla la consulta.
 */
export const recibirServicios = async (req, res) => {

  try {
    //llamar a la bbdd 
    //Almacenamos en variable data el resultado de la funcion. 
    const data = await ServicioModel.getAllServices()

    if (data.length === 0) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontraron servicios.'
      })
    }

    res.status(200).json({
      ok: true,
      msg: 'Recibiendo servicios......',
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
 * Obtiene un servicio por su identificador.
 * @async
 * @function recibirServicioPorId
 * @param {Object} req - `req.params.id` es el id del servicio.
 * @param {Object} res
 * @returns {Promise<void>} Responde 200 con el servicio, 404 si no existe o 500 si falla la consulta.
 */
export const recibirServicioPorId = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger id
    const id = req.params.id

    //Almacenamos en variable data el resultado de la funcion. 
    const data = await ServicioModel.getAServiceById(id)

    if (!data) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningún servicio con ese id.'
      })
    }


    res.status(200).json({
      ok: true,
      msg: 'Recibiendo un servicio por su ID......',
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
 * Modifica un servicio por su identificador.
 * Los campos omitidos en el body conservan su valor actual.
 * @async
 * @function modificarServicioById
 * @param {Object} req - Body `{ servicio?: string, descripcion?: string }`.
 * @param {Object} res
 * @returns {Promise<void>} Responde 201 con el servicio actualizado, 404 si no existe o 500 si falla.
 */
export const modificarServicioById = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger id
    const id = req.params.id
    //Recoger servicio y descripcion
    const { servicio, descripcion } = req.body

    //Almacenar en variable data el resultado de la funcion
    const data = await ServicioModel.updateAServiceById(servicio, descripcion, id)

    if (!data) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningún serivicio con ese id.'
      })
    }

    return res.status(201).json({
      ok: true,
      msg: 'Modificando o actualizando un servicio por su ID......',
      data
    });

  } catch (error) {
    console.error(error)
    return res.status(500).json({
      ok: false,
      msg: 'Error de servidor.'
    });
  }

};


/**
 * Elimina un servicio por su identificador.
 * @async
 * @function eliminarServicioByID
 * @param {Object} req - `req.params.id` es el id del servicio.
 * @param {Object} res
 * @returns {Promise<void>} Responde 200 si existía, 404 si no existe o 500 si falla la operación.
 */
export const eliminarServicioByID = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger el id
    const id = req.params.id

    //Almacenamos en variable data el resultado de la funcion.
    const data = await ServicioModel.deleteAServiceById(id)

    //Si no se devolvió ninguna fila, el id no existía.
    if (!data) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningún servicio con ese id.'
      })
    }

    return res.status(200/*204*/).json({
      ok: true,
      msg: 'Servicio eliminado......'
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      msg: 'Error de servidor.'
    })
  }

};


/**
 * Crea un servicio nuevo.
 * @async
 * @function crearServicio
 * @param {Object} req - Body `{ servicio: string, descripcion?: string }`.
 * @param {Object} res
 * @returns {Promise<void>} Responde 201 con el servicio creado o 500 si falla la inserción.
 */
export const crearServicio = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger el servicio y la descripcion
    const { servicio, descripcion } = req.body
    // //Si al crear no ponemos descripcion
    // const descripcionFinal = descripcion ?? "Sin descripcion."

    //Almacenamos en variable data el resultado de la funcion.
    const data = await ServicioModel.createAService(servicio, descripcion)

    return res.status(201).json({
      ok: true,
      msg: 'servicio creado.....',
      data
    });

  } catch (error) {
    console.error(error)
    return res.status(500).json({
      ok: false,
      msg: 'Error de servidor.'
    })
  }

};
