import { Router } from "express";
import {
    obtenerPeliculasLocalesController,
    buscarPeliculasLocalesController,
    obtenerPeliculaPorIdController,
    crearPeliculasLocalController,
    actualizarPeliculasLocalController,
    eliminarPeliculasLocalController,
} from "../Controllers/peliculaLocalControllers.mjs";
import { validarPeliculaLocal } from "../Middlewares/peliculaLocalMiddleware.mjs";
import { paginacionFiltroMiddleware } from "../Middlewares/paginacionFiltroMiddleware.mjs";
import { autenticarToken, autorizarRoles } from "../Middlewares/authMiddleware.mjs";

const router = Router();
// Obtener todas las películas
router.get("/", paginacionFiltroMiddleware, obtenerPeliculasLocalesController);
// Buscar películas por término
router.get("/buscar", buscarPeliculasLocalesController);
// Obtener película por ID
router.get("/:id", obtenerPeliculaPorIdController);
// Crear nueva película
router.post("/", autenticarToken, autorizarRoles("dueno"), validarPeliculaLocal, crearPeliculasLocalController);
// Actualizar película
router.put("/:id", autenticarToken, autorizarRoles("dueno"), validarPeliculaLocal, actualizarPeliculasLocalController);
// Eliminar película
router.delete("/:id", autenticarToken, autorizarRoles("dueno"), eliminarPeliculasLocalController);

export default router;