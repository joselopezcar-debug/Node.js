const adminRepo = require("../repositories/AdministradorRepository");

class LoginService {
    async login(usuario, clave) {
        return await adminRepo.findByUserAndPassword(usuario, clave);
    }
}

module.exports = new LoginService();