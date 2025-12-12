const articuloRepo = require("../repositories/ArticuloRepository");

class ArticuloService {
    async listar() {
        return await articuloRepo.findAll();
    }

    async obtener(id) {
        return await articuloRepo.findById(id);
    }

    async crear(data) {
        return await articuloRepo.create(data);
    }

    async actualizar(id, data) {
        return await articuloRepo.update(id, data);
    }

    async eliminar(id) {
        return await articuloRepo.delete(id);
    }
}

module.exports = new ArticuloService();