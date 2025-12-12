const mongoose = require("mongoose");

const AdministradorSchema = new mongoose.Schema({
    usuario: { type: String, required: true, unique: true },
    clave: { type: String, required: true },
    correo: { type: String, required: true }
}, { collection: "administrador" });

module.exports = mongoose.model("Administrador", AdministradorSchema);