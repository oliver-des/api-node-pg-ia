// -------------------------- CONSULTAS SERVICIOS --------------------------
export const serviciosQueries = {

    recibirServicios: `SELECT * FROM servicios`,

    recibirServicioPorId: `SELECT * FROM servicios
                            WHERE id = $1`,

    crearServicio: `INSERT INTO servicios (servicio, descripcion)
                    VALUES ($1, $2)
                    RETURNING *`,

    modificarServicioById: `UPDATE servicios
                            SET servicio = COALESCE($1, servicio),
                                descripcion = COALESCE($2, descripcion)
                            WHERE id = $3
                            RETURNING *`,

    eliminarServicioByID: `DELETE FROM servicios
                            WHERE id = $1
                            RETURNING *`
}

// -------------------------- CONSULTAS PRODUCTOS --------------------------
export const productosQueries = {

    recibirProductos: `SELECT * FROM productos`,

    recibirProductoPorId: `SELECT * FROM productos
                            WHERE id = $1`,

    crearProducto: `INSERT INTO productos (producto, descripcion)
                    VALUES ($1, COALESCE($2, 'Sin descripción.'))
                    RETURNING *`,

    modificarProductoById: `UPDATE productos
                            SET producto = COALESCE($1, producto),
                                descripcion = COALESCE($2, descripcion)
                            WHERE id = $3
                            RETURNING *`,

    eliminarProductoByID: `DELETE FROM productos
                            WHERE id = $1
                            RETURNING *`
}

// -------------------------- CONSULTAS AUTH --------------------------
export const authQueries = {
    //Registrar usuario nuevo. Primero buscamos por email y si no existe lo creamos y lo guardamos en la bdd.
    buscarUserPorEmail: `SELECT * FROM users
                        WHERE email = $1`,
                    
    crearUser: `INSERT INTO users (name, email, password, role)
                VALUES ($1, $2, $3, $4)
                RETURNING id, name, email, role`,

    //Recibir los perfiles de los usuarios.
    recibirUsers: `SELECT id, name, email, role, created_at
                   FROM users
                   ORDER BY id`
}

