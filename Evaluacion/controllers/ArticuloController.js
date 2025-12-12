const articuloService = require("../services/ArticuloService");

class ArticuloController {
    async listar(req, res) {
        const articulos = await articuloService.listar();
        res.render("articulos/lista", { articulos });
    }

    mostrarFormularioCrear(req, res) {
        res.render("articulos/crear");
    }

    async crear(req, res) {
        await articuloService.crear(req.body);
        res.redirect("/articulos");
    }

    async mostrarFormularioEditar(req, res) {
        const articulo = await articuloService.obtener(req.params.id);
        res.render("articulos/editar", { articulo });
    }

    async actualizar(req, res) {
        await articuloService.actualizar(req.params.id, req.body);
        res.redirect("/articulos");
    }

    async eliminar(req, res) {
        await articuloService.eliminar(req.params.id);
        res.redirect("/articulos");
    }
}

module.exports = new ArticuloController();