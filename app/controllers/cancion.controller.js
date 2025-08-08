const db = require("../models");
const Cancion = db.canciones;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el nombre, de lo contrario returna error
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Nombre no puede estar vacío!"
        });
        return;
    }

    const cancion = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        artista: req.body.artista, 
        duracion: req.body.duracion,
        estension: req.body.extension,
        album: req.body.album,
        lanzamiento:req.body.lanzamiento
    };

    Cancion.create(cancion)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ha ocurrido un error creando la Cancion."
            });
        });
};

//GET
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Cancion.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ha ocurrido un error obteniendo las Canciones."
            });
        });
};

// GET por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Cancion.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Ha ocurrido un error obteniendo la cancion con el id=" + id
            });
        });
};

//GET por nombre
exports.findByName = (req, res) => {
    const nombre = req.params.nombre;

    Cancion.findAll({
        where: { nombre: { [Op.iLike]: `%${nombre}%` } }
    })
        .then(data => {
            if (data.length > 0) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontro la cancion con el nombre ${nombre}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar la cancion por nombre: " + err.message
            });
        });
};

//PUT 
exports.update = (req, res) => {
    const id = req.params.id;

    Cancion.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "la cancion ha sido actualizada correctamente."
                });
            } else {
                res.send({
                    message: `No se puede actualizar la cancion con id=${id}. Tal vez Produccion no fue encontrada o el req.body esta vacio!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error actualizando Cancion con id=" + id
            });
        });
};

// DELETE por ID
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos 
    Cancion.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Cancion fue eliminada correctamente!"
                });
            } else {
                res.send({
                    message: `No se pudo eliminar la Cancion con id=${id}. Cancion no encontada!` 
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar la Cancion con id=" + id
            });
        });
};

// DELETE todos
exports.deleteAll = (req, res) => {
    Cancion.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Las Canciones fueron eliminadas correctamente!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrio un error eliminando todas las Canciones."
            });
        });
};