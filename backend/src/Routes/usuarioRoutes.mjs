import express from "express";
import {
    registrarUsuarioPorDuenoController,
	registrarUsuarioController,
	loginUsuarioController,
	obtenerUsuariosController,
	obtenerUsuarioPorIdController,
	actualizarUsuarioPorIdController,
	eliminarUsuarioPorIdController
} from "../Controllers/usuarioControllers.mjs";
import { autenticarToken, autorizarRoles } from "../Middlewares/authMiddleware.mjs";
const router = express.Router();
// Registro Publico.
router.post("/registro", registrarUsuarioController);
// Registro por Dueño.
router.post("/registro-dueno", autenticarToken, autorizarRoles("dueno"), registrarUsuarioPorDuenoController);
// Rutas Protegidas.
router.get("/", autenticarToken, autorizarRoles("dueno"), obtenerUsuariosController);
router.delete("/:id", autenticarToken, autorizarRoles("dueno"), eliminarUsuarioPorIdController);
// Rutas CRUD usuario.
router.get("/:id", autenticarToken, obtenerUsuarioPorIdController);
router.post("/login", loginUsuarioController);
router.put("/:id", autenticarToken, autorizarRoles("dueno"), actualizarUsuarioPorIdController);

export default router;