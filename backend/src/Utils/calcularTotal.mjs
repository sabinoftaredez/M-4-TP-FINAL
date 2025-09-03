import Pelicula from "../Models/Pelicula.mjs";

// Calcular Total de precios y cantidades
const calcularTotal = async (items) => {
    if (!items.length) return { totalPrecio: 0, totalCantidad: 0 };
    const ids = items.map(item => item.ObjectId);
    const peliculas = await Pelicula.find({ _id: { $in: ids } });
    console.log('Películas encontradas:', peliculas);

    // Suma precios y cantidades
    let totalPrecio = 0;
    let totalCantidad = 0;

    items.forEach(item => {
        const peli = peliculas.find(p => p._id.toString() === item.ObjectId);
        if (peli && typeof peli.price === 'number') {
            totalPrecio += peli.price;
            totalCantidad += item.cantidad;
        }
    });

    return { totalPrecio, totalCantidad };
};

export default calcularTotal;