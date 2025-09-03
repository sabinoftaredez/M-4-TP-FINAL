import dotenv from "dotenv";

dotenv.config(); // Carga variables de entorno desde .env

import axios from 'axios';

// CONFIGURACIÓN SEGURA - Variables de entorno
const API_KEY = process.env.TMDB_API_KEY;
const API_URL = process.env.TMDB_API_URL;
const BASE_IMAGE_URL = process.env.TMDB_IMAGE_URL;
console.log('Cargando variables de entorno de TMDb...');
console.log('API_KEY:', API_KEY);
console.log('API_URL:', API_URL);
console.log('BASE_IMAGE_URL:', BASE_IMAGE_URL);
// Validación de variables de entorno al cargar - Recomendado por AI - Mayor Robustez.
if (!API_KEY || !API_URL || !BASE_IMAGE_URL) {
    console.error('❌ Error: Variables de entorno de TMDb no están configuradas');
    console.error('Verifica que el archivo .env contenga: TMDB_API_KEY, TMDB_API_URL, TMDB_IMAGE_URL');
}
// Configuración de Axios.
const tmdbClient = axios.create({
    baseURL: API_URL,
    timeout: 10000, // 10 segundos de timeout
    params: {
    api_key: API_KEY,
    language: 'es-ES', // Idioma por defecto
    },
});
// Peliculas Populares.
export const axiosPeliculasPopulares = async (page = 1) => {
    const response = await tmdbClient.get('/movie/popular', { params: { page } });
    return response.data.results;
};
// Series Populares.
export const axiosSeriesPopulares = async (page = 1) => {
    const response = await tmdbClient.get('/tv/popular', { params: { page } });
    return response.data.results;
};
// Peliculas por Genero.
export const axiosPeliculasPorGenero = async (generoId, page = 1) => {
    const response = await tmdbClient.get('/discover/movie', {
        params: { with_genres: generoId, sort_by: 'popularity.desc', page },
    });
    return response.data.results;
};
// Peliculas por Productora.
export const axiosPeliculasPorProductora = async (productoraId, page = 1) => {
    const response = await tmdbClient.get('/discover/movie', {
        params: { with_watch_providers: productoraId, sort_by: 'popularity.desc', page },
    });
    return response.data.results;
};
// Busqueda de Peliculas.
export const axiosBusquedaPeliculas = async (query, page = 1) => {
    const response = await tmdbClient.get('/search/movie', { params: { query, page } });
    return response.data.results;
};