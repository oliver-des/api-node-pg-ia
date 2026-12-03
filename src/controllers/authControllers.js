import bcrypt from "bcryptjs"

import { createNewUser, findUserByEmail } from "../models/authModels.js"
import { generateJWT } from "../helpers/jwt.js"



export const createUser = async (req, res) => {
    try {
        // RECOGER LOS DATOS req.body (name, email, password)
        const data = req.body
        // console.log(data)

        //comprobar si existe
        const existe = await findUserByEmail(data.email)
        // console.log(existe)


        //Si existe devolver respuesta 400
        if (existe) {
            return res.status(400).json({
                ok: false,
                msg: 'El usuario ya existe.'
            })
        }


        //Si no existe se anade a la bbdd

        //Encriptar la contraseña, no es seguro subirla normal.
        const hash = bcrypt.hashSync(data.password, 10);

        //Creamos usuario
        const usuario = await createNewUser({ name: data.name, email: data.email, password: hash })
        console.log(usuario)

        //Creamos token
        const token = generateJWT()
        console.log(token)

        //Almaceno el token en las cookies



        return res.status(201).json({
            ok: true,
            msg: 'Usuario registrado correctamente',
            // data
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            ok: false,
            msg: 'Error de servidor. Ponte en contacto con el administrador.'
        })
    }

}
