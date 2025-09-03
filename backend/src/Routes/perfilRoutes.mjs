import express from "express";
import {
    crearPerfilController,
    listarPerfilesController,
    obtenerPerfilController,
    actualizarPerfilController,
    eliminarPerfilController
} from "../Controllers/perfilControllers.mjs";
import { autenticarToken } from "../Middlewares/authMiddleware.mjs";
import { validarPerfil } from "../Middlewares/perfilMiddleware.mjs";

const router = express.Router();

router.use(autenticarToken);

router.post("/", validarPerfil, crearPerfilController);
router.get("/", listarPerfilesController);
router.get("/:id", obtenerPerfilController);
router.put("/:id", validarPerfil, actualizarPerfilController);
router.delete("/:id", eliminarPerfilController);

export default router;