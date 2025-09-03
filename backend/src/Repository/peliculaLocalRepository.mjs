import mongoose from "mongoose";
import Pelicula from "../Models/Pelicula.mjs";

// Obtener Todas.
export const obtenerTodas = () => Pelicula.find();
// Buscar Peliculas Por Termino.
export const buscarPorTermino = (termino) =>
    Pelicula.find({ title: { $regex: termino, $options: 'i' } });
// Obtener Pelicula por ID.
export const obtenerPorId = (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return null;
    }
    return Pelicula.findById(id);
};
// Crear Nueva Pelicula.
export const crear = (datos) => {
    const pelicula = new Pelicula({
        title: datos.title.trim(),
        poster: datos.poster.trim(),
        price: parseInt(datos.price)
    });
    return pelicula.save();
};
// Actualizar Pelicula.
export const actualizar = (id, datosActualizados) => Pelicula.findByIdAndUpdate(id,
        {
            title: datosActualizados.title.trim(),
            poster: datosActualizados.poster.trim(),
            price: parseInt(datosActualizados.price)
        },
        { new: true }
    );
// Eliminar Pelicula.
export const eliminar = (id) => Pelicula.findByIdAndDelete(id);
// Nueva función para obtener películas con filtros y Paginación
export const obtenerPeliculas = (filtros = {}, paginacion = {}) => {
    const { page = 1, limit = 10 } = paginacion;
    const skip = (page - 1) * limit;
    return Pelicula.find(filtros).skip(skip).limit(limit);
};