//Importamos los models de servicios.
import ServicioModel from "../models/servicioModels.js";

//----------------------------- CONTROLLERS SERVICIOS -----------------------------

//Controlador para recibir servicios.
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



//Controlador para recibir un servicio por su ID.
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


//Controlador para modificar un servicio por su ID.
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


//Controlador para eliminar un servicio por su ID.
export const eliminarServicioByID = async (req, res) => {

  try {
    //llamar a la bbdd
    //Recoger el id
    const id = req.params.id

    //Almacenamos en variable data el resultado de la funcion.
    const data = ServicioModel.deleteAServiceById(id)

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


//Controlador para crear un servicio nuevo.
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
