const Administrador = require("../models/Administrador");

class AdministradorRepository {
    async findByUserAndPassword(usuario, clave) {
        return await Administrador.findOne({ usuario, clave });
    }
}

module.exports = new AdministradorRepository();