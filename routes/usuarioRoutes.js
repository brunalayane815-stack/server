const express = require("express");
const router = express.Router();

const usuarioController = require("../controller/usuarioController.js");

router.post("/cadastrar", usuarioController.cadastrar);
router.post("/login", usuarioController.login);

module.exports = router;