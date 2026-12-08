//Importamos la instancia configurada de Cloudinary.
import cloudinary from '../config/cloudinary.js'

//Carpeta raíz dentro de Cloudinary para todos los assets de la API.
const carpetaBase = process.env.CLOUDINARY_FOLDER || 'api-node-pg-ia'

/**
 * Sube una imagen a Cloudinary desde un buffer en memoria.
 * @async
 * @function subirImagen
 * @param {Buffer} buffer - Contenido binario de la imagen (lo aporta multer).
 * @param {string} carpeta - Subcarpeta de destino (por ejemplo `productos` o `servicios`).
 * @returns {Promise<{url: string, publicId: string}>} URL segura y `public_id` del asset.
 * @throws {Error} Si Cloudinary rechaza la subida.
 */
export const subirImagen = (buffer, carpeta) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: `${carpetaBase}/${carpeta}`,
                resource_type: 'image',
                allowed_formats: ['jpg', 'jpeg', 'png', 'webp']
            },
            (error, result) => {
                if (error) {
                    return reject(error)
                }
                resolve({
                    url: result.secure_url,
                    publicId: result.public_id
                })
            }
        )

        uploadStream.end(buffer)
    })
}

/**
 * Elimina una imagen de Cloudinary de forma best-effort: si falla, se registra
 * el aviso pero no se propaga el error para no romper la petición principal.
 * @async
 * @function eliminarImagen
 * @param {string|null|undefined} publicId - `public_id` del asset a borrar.
 * @returns {Promise<void>}
 */
export const eliminarImagen = async (publicId) => {
    if (!publicId) return

    try {
        await cloudinary.uploader.destroy(publicId, {
            resource_type: 'image',
            invalidate: true
        })
    } catch (error) {
        console.warn(`No se pudo eliminar la imagen de Cloudinary (${publicId}): ${error.message}`)
    }
}
