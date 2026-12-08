import bcrypt from "bcryptjs"
import cookieParser from "cookie-parser"

import { createNewUser, findUserByEmail, findAllUsers } from "../models/authModels.js"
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
        const token = await generateJWT(usuario)
        console.log(token)


        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 1 * 60 * 60 * 1000 // 1 hora en milisegundos (el token también expira en 1 hora.)
        }

        //Almaceno el token en las cookies
        //como primer argumento recibe el nombre, segundo el dato, tercero configuracion.
        res.cookie('token', token, cookieOptions)


        return res.status(201).json({
            ok: true,
            msg: 'Usuario registrado correctamente',
            data: usuario,
            token
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            ok: false,
            msg: 'Error de servidor. Ponte en contacto con el administrador.'
        })
    }

}

export const loginUser = async (req, res) => {
    try {
        // Recoger email y password del body.
        const { email, password } = req.body

        // findUserByEmail trae también el hash de la contraseña.
        const usuario = await findUserByEmail(email)

        // Mismo mensaje si no existe el email o si falla la contraseña:
        // así no revelamos qué dato es incorrecto.
        if (!usuario || !bcrypt.compareSync(password, usuario.password)) {
            return res.status(401).json({
                ok: false,
                msg: 'Credenciales incorrectas.'
            })
        }

        // El token se firma con el id y el role reales de la BD.
        const token = await generateJWT(usuario)

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 1 * 60 * 60 * 1000 // 1 hora, igual que la expiración del token.
        }

        // Guardamos el token en cookie, igual que en el registro.
        res.cookie('token', token, cookieOptions)

        return res.json({
            ok: true,
            msg: 'Sesión iniciada correctamente',
            data: {
                id: usuario.id,
                name: usuario.name,
                email: usuario.email,
                role: usuario.role
            },
            token
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            ok: false,
            msg: 'Error de servidor. Ponte en contacto con el administrador.'
        })
    }
}

export const renewToken = async (req, res) => {
    try {
        // req.user lo rellena validateJWT: { id, role }.
        // generateJWT firma exactamente esos dos campos.
        const token = await generateJWT(req.user)

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 1 * 60 * 60 * 1000 // 1 hora, igual que la expiración del token.
        }

        // Renovamos también la cookie, no solo el token de la respuesta.
        res.cookie('token', token, cookieOptions)

        return res.json({
            ok: true,
            msg: 'Token renovado correctamente',
            user: req.user,
            token
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            ok: false,
            msg: 'Error de servidor. Ponte en contacto con el administrador.'
        })
    }
}

export const getUserProfiles = async (req, res) => {
    try {
        // findAllUsers devuelve un array (puede estar vacío).
        const usuarios = await findAllUsers()

        return res.status(200).json({
            ok: true,
            count: usuarios.length,
            data: usuarios
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            ok: false,
            msg: 'Error de servidor. Ponte en contacto con el administrador.'
        })
    }
}