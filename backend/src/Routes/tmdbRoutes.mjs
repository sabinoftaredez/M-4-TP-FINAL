import { Router } from 'express';
import {
    getPeliculasPopulares,
    getSeriesPopulares,
    getPeliculasPorGenero,
    getPeliculasPorProductora,
    getBuscarPeliculas,
} from '../Controllers/tmdbCotrollers.mjs';

const router = Router();

router.get('/peliculas-populares', getPeliculasPopulares);
router.get('/series-populares', getSeriesPopulares);
router.get('/peliculas-genero/:genero', getPeliculasPorGenero);
router.get('/peliculas-productora/:productora', getPeliculasPorProductora);
router.get('/buscar', getBuscarPeliculas);

export default router;