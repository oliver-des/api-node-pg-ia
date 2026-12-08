import 'dotenv/config'
import { v2 as cloudinary } from 'cloudinary'

// Variables necesarias para firmar las peticiones contra Cloudinary.
const variablesRequeridas = [
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET'
]

const faltantes = variablesRequeridas.filter((nombre) => !process.env[nombre])

if (faltantes.length > 0) {
    throw new Error(
        `Faltan variables de entorno de Cloudinary: ${faltantes.join(', ')}. ` +
        'Revisa tu archivo .env (puedes tomar .env.template como referencia).'
    )
}

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
})

export default cloudinary
