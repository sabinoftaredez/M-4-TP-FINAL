import *as peliculasLocalRepository from "../Repository/peliculaLocalRepository.mjs";

// Servicio usando Mongoose y la base de datos
// =====================================
// FUNCIONES CRUD
// =====================================
// LEER Peliculas Locales.
export const obtenerPeliculasLocales = async () => {
    return await peliculasLocalRepository.obtenerTodas();
};
// LEER Peliculas Locales por Termino.
export const buscarPeliculasLocales = async (termino) => {
    return await peliculasLocalRepository.buscarPorTermino(termino);
};
// LEER Pelicula Local por ID.
export const obtenerPeliculaPorId = async (id) => {
    return await peliculasLocalRepository.obtenerPorId(id);
};
// CREAR Nueva Pelicula.
export const crearPeliculaLocal = async (nuevaPelicula) => {
    // Verificar Duplicados.
    const duplicado = await peliculasLocalRepository.buscarPorTermino(nuevaPelicula.title);
    if (duplicado.length > 0) {
        return { success: false, message: 'Ya existe una pelicula con ese titulo' };
    }
    // Crear Pelicula.
    try {
        const pelicula = await peliculasLocalRepository.crear(nuevaPelicula);
        return { success: true, pelicula, message: 'Pelicula Creada Exitosamente' };
    } catch (error) {
        return { success: false, message: error.message };
    }
};
// ACTUALIZACIÓN de Peliculas Locales.
export const actualizarPeliculaLocal = async (id, datosActualizados) => {
    // Verificar Duplicados.
    const peliculas = await peliculasLocalRepository.obtenerTodas();
    const existeTitulo = peliculas.find(
        p => p.id.toString() !== id && p.title.toLowerCase() === datosActualizados.title.toLowerCase()
    );
    // Actualizar.
    try {
        const peliculasActualizadas = await peliculasLocalRepository.actualizar(id, datosActualizados);
        if (!peliculasActualizadas) {
            return { success: false, message: 'Pelicula no encontrada' };
        }
        return { success: true, peliculas: peliculasActualizadas, message: 'Peliculas Actualizadas Exitosamente' };
    } catch (error) {
        return { success: false, message: error.message };
    }
};
// ELIMINAR Pelicula Local.
export const eliminarPeliculaLocal = async (id) => {
    try {
        const peliculaEliminada = await peliculasLocalRepository.eliminar(id);
        if (!peliculaEliminada) {
            return { success: false, message: 'Pelicula no encontrada' };
        }
        return { success: true, pelicula: peliculaEliminada, message: 'Pelicula Eliminada Exitosamente' };
    } catch (error) {
        return { success: false, message: error.message };
    }
};
// UTILITY Para Estadísticas del Catalogo.
export const obtenerEstadisticasPeliculas = async () => {
    const peliculas = await peliculasLocalRepository.obtenerTodas();
    const totalPeliculas = peliculas.length;
    const precioPromedio = totalPeliculas > 0
    ? peliculas.reduce((sum, p) => sum + p.price, 0) / totalPeliculas : 0;
    const precioMin = totalPeliculas > 0
    ? Math.min(...peliculas.map(p => p.price)) : 0;
    const precioMax = totalPeliculas > 0
    ? Math.max(...peliculas.map(p => p.price)) : 0;
    return {
        total: totalPeliculas,
        precioPromedio: Math.round(precioPromedio),
        precioMin,
        precioMax
    };
};