import * as carritoRepository from '../Repository/carritoRepository.mjs';
import calcularTotal from '../Utils/calcularTotal.mjs';


export const obtenerCarrito = async (usuarioId) => {
    let carrito = await carritoRepository.obtenerPorUsuario(usuarioId);
    if (!carrito) {
        carrito = await carritoRepository.crear(usuarioId);
    }
    return carrito;
};
export const agregarAlCarrito = async (usuarioId, item) => {
    const itemCarrito = {
        ObjectId: item.ObjectId || item._id,
        title: item.title,
        poster: item.poster,
        price: item.price,
        cantidad: 1
    };

    // Validar que el item tenga un ID válido
    console.log('Item recibido para agregar al carrito:', item);
    if (!item.ObjectId) {
        throw new Error("Error: El item no tiene un ObjectId válido.");
    }

    // Obtén el carrito actual
    let carrito = await carritoRepository.obtenerPorUsuario(usuarioId);
    if (!carrito) {
        carrito = await carritoRepository.crear(usuarioId);
    }

    // Agrega el item localmente para calcular el total
    const nuevosItems = [...carrito.items, itemCarrito];
    const { totalPrecio, totalCantidad } = await calcularTotal(nuevosItems);

    // Actualiza el carrito en la base de datos con el item y el total
    carrito = await carritoRepository.agregarItem(usuarioId, itemCarrito, totalPrecio);

    console.log('Carrito enviado al frontend:', carrito);
    return carrito;
};
export const eliminarDelCarrito = async (usuarioId, peliculaId) => {
    let carrito = await carritoRepository.eliminarItem(usuarioId, peliculaId);
    if (!carrito) {
        carrito = await carritoRepository.crear(usuarioId);
    }
      // Carrito actualizado.
    const nuevosItems = carrito.items.filter(item => item.ObjectId !== peliculaId);
    const { totalPrecio, totalCantidad } = await calcularTotal(nuevosItems);
    await carritoRepository.eliminarItem(usuarioId, peliculaId, totalPrecio );
    carrito.total = totalPrecio;
    carrito.cantidadTotal = totalCantidad;
    // Retorna y Guardado Total desde el Repositorio.
    await carrito.save();
    return carrito;
};
export const vaciarCarrito = async (usuarioId) => {
    let carrito = await carritoRepository.vaciar(usuarioId);
    if (!carrito) {
        carrito = await carritoRepository.crear(usuarioId);
    }
    return carrito;
};