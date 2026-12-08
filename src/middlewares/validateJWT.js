import jwt from 'jsonwebtoken'

export const validateJWT = (req, res, next) => {

    const authHeader = req.header('authorization')

    // El token puede venir en la cabecera (Postman/curl) o en la cookie httpOnly que el navegador envía sola. La cabecera tiene prioridad.
    const token = authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1] : req.cookies?.token

    if (!token) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no proporcionado'
        })
    }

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