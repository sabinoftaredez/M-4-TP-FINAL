import { autenticarToken } from "../Middlewares/authMiddleware.mjs";
import { requiereAuth } from "../Middlewares/carritoMiddleware.mjs";
import * as carritoControllers from '../Controllers/carritoControllers.mjs';
import { Router } from "express";

const router = Router();

router.get('/', autenticarToken, requiereAuth, carritoControllers.obtenerCarrito);
router.post('/', autenticarToken, requiereAuth, carritoControllers.agregarAlCarrito);
router.delete('/:ObjectId', autenticarToken, requiereAuth, carritoControllers.eliminarDelCarrito);
router.delete('/', autenticarToken, requiereAuth, carritoControllers.vaciarCarrito);

export default router;