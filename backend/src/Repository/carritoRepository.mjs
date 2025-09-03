import Carrito from "../Models/Carrito.mjs";

export const obtenerPorUsuario = (usuarioId) => Carrito.findOne({ usuario: usuarioId });
export const crear = (usuarioId) => Carrito.create({ usuario: usuarioId, items: [], total: 0 });
export const agregarItem = (usuarioId, item, nuevoTotal) => {
    console.log('agregarItem - usuarioId:', usuarioId, 'item:', item, 'nuevoTotal:', nuevoTotal);
    return Carrito.findOneAndUpdate(
        { usuario: usuarioId },
        { $push: { items: item }, $set: { total: nuevoTotal } },
        { new: true, upsert: true }
    );
};
export const eliminarItem = (usuarioId, peliculaId, nuevoTotal) => {
    console.log('eliminarItem - usuarioId:', usuarioId, 'peliculaId:', peliculaId, 'nuevoTotal:', nuevoTotal);
    return Carrito.findOneAndUpdate(
        { usuario: usuarioId },
        { $pull: { items: { ObjectId: peliculaId } }, $set: { total: nuevoTotal } },
        { new: true }
    );
};
export const vaciar = (usuarioId) => Carrito.findOneAndUpdate(
    { usuario: usuarioId },
    { $set: { items: [], total: 0 } },
    { new: true }
);