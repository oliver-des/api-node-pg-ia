import express from 'express';
import { crearProducto, eliminarProductoByID, modificarProductoById, recibirProductoPorId, recibirProductos } from '../controllers/productosControllers.js';
import { check, param } from 'express-validator';
import { validateInputs } from '../middlewares/validateInputs.js';
import { validateJWT } from '../middlewares/validateJWT.js';
import { validateRole } from '../middlewares/validateRole.js';
import { uploadImagen } from '../middlewares/upload.js';

const routerProductos = express.Router();

//GET ALL PRODUCTS urlBase/api/v1/productos
routerProductos.get('/', validateJWT, validateRole('user', 'admin'), recibirProductos);

//GET A PRODUCT BY ID urlBase/api/v1/productos/:id
routerProductos.get('/:id',

	//middleware para validar token y rol
	validateJWT,
	validateRole('admin'),

	//middleware para validar id
	param("id")
		.isInt({ min: 1, max: 2147483647 })
		.withMessage("El id debe ser un número entero positivo"),

	//middleware para validar errores
	validateInputs,

	recibirProductoPorId);

//POST A PRODUCT urlBase/api/v1/productos
routerProductos.post('/',

	//middleware para validar token y rol
	validateJWT,
	validateRole('admin'),

	//middleware para subir la imagen opcional (campo "imagen").
	//Debe ir antes de las validaciones para que multer parsee el multipart.
	uploadImagen,

	//middleware para validar producto y descripcion.
	check("producto")
		.notEmpty().withMessage("El nombre del producto es obligatorio.")
		.bail()
		.isString().withMessage("El nombre del producto debe ser texto.")
		.bail()
		.isLength({ max: 100 }).withMessage("El nombre del producto no puede superar los 100 caracteres."),
	check("descripcion")
		.optional()
		.notEmpty().withMessage("La descripción no puede estar vacía.")
		.bail()
		.isString().withMessage("La descripción debe ser texto.")
		.bail()
		.isLength({ max: 100 }).withMessage("La descripción no puede superar los 100 caracteres."),

	//middleware para validar errores
	validateInputs,

	crearProducto);

//PUT A PRODUCT BY ID urlBase/api/v1/productos/:id
routerProductos.put('/:id',

	//middleware para validar token y rol
	validateJWT,
	validateRole('admin'),

	//middleware para subir la imagen opcional (campo "imagen").
	uploadImagen,

	//middleware para validar producto y descripcion (ambos opcionales: actualización parcial).
	check("producto")
		.optional()
		.notEmpty().withMessage("El nombre del producto no puede estar vacío.")
		.bail()
		.isString().withMessage("El nombre del producto debe ser texto.")
		.bail()
		.isLength({ max: 100 }).withMessage("El nombre del producto no puede superar los 100 caracteres."),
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

	modificarProductoById);

//DELETE A PRODUCT BY ID urlBase/api/v1/productos/:id
routerProductos.delete('/:id',

	//middleware para validar token y rol
	validateJWT,
	validateRole('admin'),

	//middleware para validar id
	param("id")
		.isInt({ min: 1, max: 2147483647 })
		.withMessage("El id debe ser un número entero positivo"),

	//middleware para validar errores
	validateInputs,

	eliminarProductoByID);

export default routerProductos;
