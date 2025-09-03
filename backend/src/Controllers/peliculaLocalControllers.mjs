import * as peliculaLocalesService from '../Service/peliculaLocalesService.mjs';

// Obtener todas las Películas Locales
export const obtenerPeliculasLocalesController = async (req, res) => {
    try {
        const peliculas = await peliculaLocalesService.obtenerPeliculasLocales();
        res.status(200).json(peliculas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Buscar Películas por término
export const buscarPeliculasLocalesController = async (req, res) => {
    try {
        const { termino } = req.query;
        console.log("Controller buscarPeliculaLocal - body:", req.body);
        const peliculas = await peliculaLocalesService.buscarPeliculasLocales(termino);
        res.status(200).json(peliculas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Obtener Película por ID
export const obtenerPeliculaPorIdController = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("Controller obtenerPeliculaLocal - body:", req.body);
        const pelicula = await peliculaLocalesService.obtenerPeliculaPorId(id);
        if (!pelicula) {
            return res.status(404).json({ mensaje: 'Pelicula no encontrada' });
        }
        res.status(200).json(pelicula);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Crear Película
export const crearPeliculasLocalController = async (req, res) => {
    try {
        const resultado = await peliculaLocalesService.crearPeliculaLocal(req.body);
        console.log("Controller crearPeliculaLocal - body:", req.body);
        if (!resultado.success) {
            return res.status(400).json({ mensaje: resultado.message });
        }
        res.status(201).json(resultado.pelicula);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Actualizar Película
export const actualizarPeliculasLocalController = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("Controller actualizarPeliculaLocal - body:", req.body);
        const resultado = await peliculaLocalesService.actualizarPeliculaLocal(id, req.body);
        if (!resultado.success) {
            return res.status(404).json({ mensaje: resultado.message });
        }
        res.status(200).json(resultado.peliculas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Eliminar Película
export const eliminarPeliculasLocalController = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("Controller eliminarPeliculaLocal - body:", req.body);
        const resultado = await peliculaLocalesService.eliminarPeliculaLocal(id);
        if (!resultado.success) {
            return res.status(404).json({ mensaje: resultado.message });
        }
        res.status(200).json({ mensaje: resultado.message });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};