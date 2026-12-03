//importo las rutas de express.
import { Router } from 'express'
import { check, body, param } from 'express-validator'

import { createUser } from '../controllers/authControllers.js'
import { validateInputs } from '../middlewares/validateInputs.js'

//Creo rutas para auth.
export const routerAuth = Router()

////REGISTRO urlBase/api/v1/productos
routerAuth.post('/registro',
    [
        //middleware para validar name, email y password.
        check('name')
            .not()
            .isEmpty()
            .withMessage('El nombre es obligatorio'),
        check('email')
            .isEmail()
            .withMessage('El email no es valido'),
        check('password')
            .isLength({ min: 6, max: 10 })
            .withMessage('La contrasena debe tener entre 6 y 10 caracteres'),
        //middleware para validar errores
        validateInputs,
    ],
    createUser)