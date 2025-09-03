import {
    obtenerPeliculasPopulares,
    obtenerSeriesPopulares,
    obtenerPeliculasPorGenero,
    obtenerPeliculasPorProductora,
    buscarPeliculas,
} from '../Service/tmdbService.mjs';
// Controlador para obtener películas populares.
export const getPeliculasPopulares = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const peliculas = await obtenerPeliculasPopulares(page);
        res.json(peliculas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// Controlador para obtener series populares.
export const getSeriesPopulares = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const series = await obtenerSeriesPopulares(page);
        res.json(series);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// Controlador para obtener películas por género.
export const getPeliculasPorGenero = async (req, res) => {
    try {
        const { genero } = req.params;
        const page = parseInt(req.query.page) || 1;
        const peliculas = await obtenerPeliculasPorGenero(genero, page);
        res.json(peliculas);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
// Controlador para obtener películas por productora.
export const getPeliculasPorProductora = async (req, res) => {
    try {
        const { productora } = req.params;
        const page = parseInt(req.query.page) || 1;
        const peliculas = await obtenerPeliculasPorProductora(productora, page);
        res.json(peliculas);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
// Controlador para buscar películas.
export const getBuscarPeliculas = async (req, res) => {
    try {
        const { query } = req.query;
        const page = parseInt(req.query.page) || 1;
        const peliculas = await buscarPeliculas(query, page);
        res.json(peliculas);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};