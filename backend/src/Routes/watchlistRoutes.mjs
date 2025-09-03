import express from "express";
import {
    agregarAWLController,
    obtenerWatchlistController,
    eliminarDeWLController,
    limpiarWatchlistController
} from "../Controllers/watchlistControllers.mjs";
import { autenticarToken } from "../Middlewares/authMiddleware.mjs";
import { validarWatchlist } from "../Middlewares/watchlistMiddleware.mjs";

const router = express.Router();

router.use(autenticarToken);

router.post("/", validarWatchlist, agregarAWLController);
router.get("/:perfilId", obtenerWatchlistController);
router.delete("/:perfilId/:peliculaId", eliminarDeWLController);
router.delete("/:perfilId", limpiarWatchlistController);

export default router;