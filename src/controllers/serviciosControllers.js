//Importamos los models de servicios.
import ServicioModel from "../models/servicioModels.js";
//Importamos los helpers de Cloudinary para subir y eliminar imágenes.
import { subirImagen, eliminarImagen } from "../helpers/cloudinaryHelpers.js";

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
 * Si se envía una imagen nueva, se sube a Cloudinary y se elimina la anterior.
 * @async
 * @function modificarServicioById
 * @param {Object} req - Body `{ servicio?: string, descripcion?: string }` y archivo opcional `imagen`.
 * @param {Object} res
 * @returns {Promise<void>} Responde 201 con el servicio actualizado, 404 si no existe o 500 si falla.
 */
export const modificarServicioById = async (req, res) => {

  const id = req.params.id
  let imagenSubida = null

  try {
    //Recoger servicio y descripcion
    const { servicio, descripcion } = req.body

    //Comprobar que el servicio existe antes de subir una imagen nueva.
    const actual = await ServicioModel.getAServiceById(id)

    if (!actual) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningún serivicio con ese id.'
      })
    }

    //Si se envió una imagen nueva, subirla a Cloudinary.
    if (req.file) {
      imagenSubida = await subirImagen(req.file.buffer, 'servicios')
    }

    //Almacenar en variable data el resultado de la funcion
    const data = await ServicioModel.updateAServiceById(
      servicio,
      descripcion,
      imagenSubida?.url ?? null,
      imagenSubida?.publicId ?? null,
      id
    )

    if (!data) {
      //El servicio pudo eliminarse entre la comprobación y el UPDATE.
      if (imagenSubida) await eliminarImagen(imagenSubida.publicId)
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningún serivicio con ese id.'
      })
    }

    //Si se reemplazó la imagen, borrar la anterior de Cloudinary.
    if (imagenSubida && actual.imagen_public_id) {
      await eliminarImagen(actual.imagen_public_id)
    }

    return res.status(201).json({
      ok: true,
      msg: 'Modificando o actualizando un servicio por su ID......',
      data
    });

  } catch (error) {
    //Evitar dejar la imagen recién subida si algo falla después.
    if (imagenSubida) await eliminarImagen(imagenSubida.publicId)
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

    //Borrar la imagen asociada en Cloudinary (best-effort).
    if (data.imagen_public_id) {
      await eliminarImagen(data.imagen_public_id)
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
 * Si se envía un archivo en el campo `imagen`, se sube a Cloudinary.
 * @async
 * @function crearServicio
 * @param {Object} req - Body `{ servicio: string, descripcion?: string }` y archivo opcional `imagen`.
 * @param {Object} res
 * @returns {Promise<void>} Responde 201 con el servicio creado o 500 si falla la inserción.
 */
export const crearServicio = async (req, res) => {

  let imagenSubida = null

  try {
    //llamar a la bbdd
    //Recoger el servicio y la descripcion
    const { servicio, descripcion } = req.body
    // //Si al crear no ponemos descripcion
    // const descripcionFinal = descripcion ?? "Sin descripcion."

    //Si se envió una imagen, subirla a Cloudinary antes de guardar el servicio.
    if (req.file) {
      imagenSubida = await subirImagen(req.file.buffer, 'servicios')
    }

    //Almacenamos en variable data el resultado de la funcion.
    const data = await ServicioModel.createAService(
      servicio,
      descripcion,
      imagenSubida?.url ?? null,
      imagenSubida?.publicId ?? null
    )

    return res.status(201).json({
      ok: true,
      msg: 'servicio creado.....',
      data
    });

  } catch (error) {
    //Si la subida se completó pero la inserción falló, no dejar la imagen huérfana.
    if (imagenSubida) await eliminarImagen(imagenSubida.publicId)
    console.error(error)
    return res.status(500).json({
      ok: false,
      msg: 'Error de servidor.'
    })
  }

};
