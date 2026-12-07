import jwt from "jsonwebtoken"

//Funcion para generar token
export const generateJWT = (usuario) => {

    // Creamos y devolvemos una Promise.
    // El token todavía no está listo: llegará más tarde.
    return new Promise((resolve, reject) => {

        // Pedimos a jwt que cree el token.
        // Cuando termine, ejecutará esta función.
        const payload = {
            id: usuario.id,
            role: usuario.role
        }

        const token = jwt.sign(
            payload,
            process.env.SECRET_KEY,
            //objeto de propiedades (docu jwt)
            { expiresIn: '1h' },
            //(promesa)
            (error, token) => {
                // Si hubo un error al crear el token...
                if (error) {
                    // Avisamos de que la Promise falló
                    // y enviamos el error.
                    console.log(error)
                    reject(error);
                } else {
                    // Si no hubo error, avisamos de que salió bien
                    // y enviamos el token.
                    resolve(token);
                }

            })
    })
}
