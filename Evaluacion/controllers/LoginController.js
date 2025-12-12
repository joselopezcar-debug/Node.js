const loginService = require("../services/LoginService");

class LoginController {
    mostrarLogin(req, res) {
        res.render("login");
    }

    async ingresar(req, res) {
        const { usuario, clave } = req.body;

        const admin = await loginService.login(usuario, clave);

        if (!admin) {
            return res.render("login", { error: "Credenciales incorrectas" });
        }

        req.session.user = admin;
        res.redirect("/articulos");
    }
}

module.exports = new LoginController();