/*Para no hacer un middleware por role, vamos a crear una función que reciba ese role como argumento, ...role porque puede recibir varios roles. Dentro de esa funcion es donde retornamos el middleware.*/

export const validateRole = (...role) => {
    return (req, res, next) => {
        //Podría darse el caso de que haya un fallo en el servidor a la hora de recoger el req.user.
        if (!req.user) {
            return res.status(500).json({
                ok: false,
                msg: 'ERROR DE SERVIDOR'
            })
        }

        //Si el role que le pasamos como argumento, no coincide con el req.user.role no le daremos permiso, si coincide si.
        if (!role.includes(req.user.role)) {
            return res.status(403).json({
                ok: false,
                msg: 'No tienes permisos.'
            })
        }

        next()
    }

}