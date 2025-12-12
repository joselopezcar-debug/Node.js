const mongoose = require("mongoose");

const ArticuloSchema = new mongoose.Schema({
    descripcion: { type: String, required: true },
    precio_soles: { type: Number, required: true },
    cantidad: { type: Number, required: true },
    stock: { type: Number, required: true },
    precio_dolares: { type: Number, required: true },
    marca: { type: String, required: true },
    modelo: { type: String, required: true }
}, { collection: "articulos" });

module.exports = mongoose.model("Articulo", ArticuloSchema);