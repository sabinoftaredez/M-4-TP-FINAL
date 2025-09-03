import * as carritoService from '../Service/carritoService.mjs';

export const obtenerCarrito = async (req, res) => {
    const carrito = await carritoService.obtenerCarrito(req.user.id);
    return res.json({
        items: carrito.items,
        total: carrito.total,
        cantidadTotal: carrito.cantidadTotal
    });
};
export const agregarAlCarrito = async (req, res) => {
    const carrito = await carritoService.agregarAlCarrito(req.user.id, req.body);
    return res.json({
        items: carrito.items,
        total: carrito.total,
        cantidadTotal: carrito.cantidadTotal
    });
};
export const eliminarDelCarrito = async (req, res) => {
    const carrito = await carritoService.eliminarDelCarrito(req.user.id, req.params.ObjectId);
    return res.json({
        items: carrito.items,
        total: carrito.total,
        cantidadTotal: carrito.cantidadTotal
    });
};
export const vaciarCarrito = async (req, res) => {
    const carrito = await carritoService.vaciarCarrito(req.user.id);
    return res.json({
        items: carrito.items,
        total: carrito.total,
        cantidadTotal: carrito.cantidadTotal
    });
};