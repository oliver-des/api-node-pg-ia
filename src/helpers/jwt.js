import jwt from "jsonwebtoken"

//Funcion para generar token
export const generateJWT = (usuario) => {

    const payload = {
        id: usuario.id,
        role: usuario.role
    }

    const token = jwt.sign(payload, process.env.SECRET_KEY, {expiresIn: '1h'}, () => {})

    return token
}