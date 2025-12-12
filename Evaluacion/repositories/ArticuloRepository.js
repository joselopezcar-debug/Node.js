const Articulo = require("../models/Articulo");

class ArticuloRepository {
    async findAll() {
        return await Articulo.find();
    }

    async findById(id) {
        return await Articulo.findById(id);
    }

    async create(data) {
        return await Articulo.create(data);
    }

    async update(id, data) {
        return await Articulo.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id) {
        return await Articulo.findByIdAndDelete(id);
    }
}

module.exports = new ArticuloRepository();