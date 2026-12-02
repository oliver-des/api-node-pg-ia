import { validationResult } from 'express-validator'

export const validateInputs = (req, res, next) => {

    //errores
    const errores = validationResult(req)

    if (!errores.isEmpty()) {
        return res.status(400).json({
            ok: false,
            errors: errores.array()
        })
    }

    //Si no hay errores, pasamos al controlador.
    next()

}