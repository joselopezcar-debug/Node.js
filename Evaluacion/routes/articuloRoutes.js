const express = require("express");
const router = express.Router();
const articuloController = require("../controllers/ArticuloController");

router.get("/", articuloController.listar);

router.get("/crear", articuloController.mostrarFormularioCrear);
router.post("/crear", articuloController.crear);

router.get("/editar/:id", articuloController.mostrarFormularioEditar);
router.post("/editar/:id", articuloController.actualizar);

router.get("/eliminar/:id", articuloController.eliminar);

module.exports = router;