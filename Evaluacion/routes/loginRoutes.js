const express = require("express");
const router = express.Router();
const loginController = require("../controllers/LoginController");

router.get("/", loginController.mostrarLogin);
router.post("/", loginController.ingresar);

module.exports = router;