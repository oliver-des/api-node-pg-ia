import multer from 'multer'

//Tipos MIME permitidos para las imágenes.
const permitidos = ['image/jpeg', 'image/png', 'image/webp']

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1 }, //máximo 5 MB y solo 1 archivo
    fileFilter: (req, file, cb) => {
        if (!permitidos.includes(file.mimetype)) {
            return cb(new Error('Solo se permiten imágenes JPG, PNG o WEBP'))
        }
        cb(null, true)
    }
})

/**
 * Elimina del body los campos de texto vacíos.
 * En `multipart/form-data` un campo opcional vacío llega como `""` y
 * express-validator lo trataría como valor presente, rompiendo `.optional()`.
 * @param {Object} [body] - Body parseado por multer.
 * @returns {void}
 */
const limpiarCamposVacios = (body) => {
    if (!body) return

    for (const [clave, valor] of Object.entries(body)) {
        if (typeof valor === 'string' && valor.trim() === '') {
            delete body[clave]
        }
    }
}

/**
 * Middleware que sube un único archivo en el campo `imagen`.
 * Envuelve `upload.single` para traducir los errores de multer a respuestas 400.
 * Las peticiones JSON se dejan pasar sin cambios.
 * @function uploadImagen
 * @param {Object} req
 * @param {Object} res
 * @param {Function} next
 * @returns {void}
 */
export const uploadImagen = (req, res, next) => {
    upload.single('imagen')(req, res, (error) => {
        if (error) {
            let msg = error.message

            if (error instanceof multer.MulterError) {
                if (error.code === 'LIMIT_FILE_SIZE') {
                    msg = 'La imagen no puede superar los 5 MB.'
                } else if (error.code === 'LIMIT_UNEXPECTED_FILE') {
                    msg = 'Campo de archivo no permitido. Usa el campo "imagen" y envía un solo archivo.'
                }
            }

            return res.status(400).json({
                ok: false,
                msg
            })
        }

        //Solo normalizamos bodies multipart; los JSON no pasan por multer.
        if (req.is('multipart/form-data')) {
            limpiarCamposVacios(req.body)
        }

        next()
    })
}
