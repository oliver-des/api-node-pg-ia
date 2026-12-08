import express from 'express';
import {
	crearServicio,
	eliminarServicioByID,
	modificarServicioById,
	recibirServicioPorId,
	recibirServicios,
} from '../controllers/serviciosControllers.js';
import { check, param } from 'express-validator'
import { validateInputs } from '../middlewares/validateInputs.js';
import { validateJWT } from '../middlewares/validateJWT.js';
import { validateRole } from '../middlewares/validateRole.js';
import { uploadImagen } from '../middlewares/upload.js';

const routerServicios = express.Router();

//GET ALL SERVICES urlBase/api/v1/servicios
routerServicios.get('/', validateJWT, validateRole('user', 'admin'), recibirServicios);

//GET A SERVICE BY ID urlBase/api/v1/servicios/:id
routerServicios.get('/:id', 

	//middleware para validar token y rol
	validateJWT,
	validateRole('admin'),

	//middleware para validar id
	param("id")
		.isInt({ min: 1, max: 2147483647 })
		.withMessage("El id debe ser un número entero positivo"),

	//middleware para validar errores
	validateInputs,
	
	recibirServicioPorId);

//POST A SERVICE urlBase/api/v1/servicios
routerServicios.post('/', 

	//middleware para validar token y rol
	validateJWT,
	validateRole('admin'),

	//middleware para subir la imagen opcional (campo "imagen").
	//Debe ir antes de las validaciones para que multer parsee el multipart.
	uploadImagen,

	//middleware para validar servicio y descripcion.
	check("servicio")
		.notEmpty().withMessage("El nombre del servicio es obligatorio.")
		.bail()
		.isString().withMessage("El nombre del servicio debe ser texto.")
		.bail()
		.isLength({ max: 100 }).withMessage("El nombre del servicio no puede superar los 100 caracteres."),
	check("descripcion")
		.optional()
		.notEmpty().withMessage("La descripción no puede estar vacía.")
		.bail()
		.isString().withMessage("La descripción debe ser texto.")
		.bail()
		.isLength({ max: 100 }).withMessage("La descripción no puede superar los 100 caracteres."),

	//middleware para validar errores
	validateInputs,
	
	crearServicio);

//PUT A SERVICE BY ID urlBase/api/v1/servicios/:id
routerServicios.put('/:id', 

	//middleware para validar token y rol
	validateJWT,
	validateRole('admin'),

	//middleware para subir la imagen opcional (campo "imagen").
	uploadImagen,

	//middleware para validar servicio y descripcion (ambos opcionales: actualización parcial).
	check("servicio")
		.optional()
		.notEmpty().withMessage("El nombre del servicio no puede estar vacío.")
		.bail()
		.isString().withMessage("El nombre del servicio debe ser texto.")
		.bail()
		.isLength({ max: 100 }).withMessage("El nombre del servicio no puede superar los 100 caracteres."),
	check("descripcion")
		.optional()
		.notEmpty().withMessage("La descripción no puede estar vacía.")
		.bail()
		.isString().withMessage("La descripción debe ser texto.")
		.bail()
		.isLength({ max: 100 }).withMessage("La descripción no puede superar los 100 caracteres."),
	//middleware para validar id
	param("id")
		.isInt({ min: 1, max: 2147483647 })
		.withMessage("El id debe ser un número entero positivo"),

	//middleware para validar errores
	validateInputs,

	modificarServicioById);

//DELETE A SERVICE BY ID urlBase/api/v1/servicios/:id
routerServicios.delete('/:id', 

	//middleware para validar token y rol
	validateJWT,
	validateRole('admin'),

	//middleware para validar id
	param("id")
		.isInt({ min: 1, max: 2147483647 })
		.withMessage("El id debe ser un número entero positivo"),

	//middleware para validar errores
	validateInputs,
	
	eliminarServicioByID);

export default routerServicios;
