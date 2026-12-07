import jwt from 'jsonwebtoken'

export const validateJWT = (req, res, next) => {

    const authHeader = req.header('authorization')

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no proporcionado'
        })
    }

    const token = authHeader.split(" ")[1]
    //console.log(token)

    try {
        // verify lanza excepción si la firma no es válida o ha caducado.
        const payload = jwt.verify(token, process.env.SECRET_KEY)

        // Guardamos los datos del token para que los use el controlador.
        // payload = { id, role, iat, exp }
        req.user = {
            id: payload.id,
            role: payload.role
        }

        // Sin esto la petición nunca llega al controlador.
        next()

    } catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no valido.'
        })

     }

    }