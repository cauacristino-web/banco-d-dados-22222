const express = require("express");
const router = express.Router();
const { clienteController } = require("../controllers/clienteController");
const { authController } = require("../controllers/authController");
const {verify} = require("../middlewares/authMiddelwares");

router.get("/clientes", verify.cliente,  clienteController.mostrarClientes);
router.post("/clientes", clienteController.cadastrarCliente);
router.put("/clientes/:idCliente", clienteController.atualizarCliente);
router.delete("/clientes/:idCliente", clienteController.deletarCliente);
router.post("/clientes/login", authController.clienteLogin);

module.exports = { clienteRoutes: router };