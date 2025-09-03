import {
  axiosPeliculasPopulares,
  axiosSeriesPopulares,
  axiosPeliculasPorGenero,
  axiosPeliculasPorProductora,
  axiosBusquedaPeliculas
} from "../Repository/tmdbRepository.mjs";
const BASE_IMAGE_URL = process.env.TMDB_IMAGE_URL;
// Transformar Peliculas.
const transformarPelicula = movie => ({
  ...movie,
  poster: movie.poster_path
    ? `${BASE_IMAGE_URL}${movie.poster_path}`
    : '/placeholder.jpg', // Fallback para imágenes faltantes
  title: movie.title || movie.name || 'Sin título', // Asegurar que tenga título
  id: movie.id,
  price: 2500, // Precio por defecto para películas de API
});
// Transformar Series.
const transformarSerie = show => ({
  ...show,
  poster: show.poster_path
    ? `${BASE_IMAGE_URL}${show.poster_path}`
    : '/placeholder.jpg', // Fallback para imágenes faltantes
  title: show.name || show.original_name || 'Sin título',
  id: show.id,
  price: 3000, // Precio diferente para series
});

// Mapeo de IDs de géneros de TMDb
const GENEROS_TMDB = {
  estrenos: 'now_playing', // Endpoint especial para estrenos
  accion: 28,
  aventura: 12,
  comedia: 35,
  'ciencia-ficcion': 878,
  crimen: 80,
  drama: 18,
  romance: 10749,
  suspenso: 53,
  terror: 27,
};

// Mapeo de IDs de productoras de streaming
const PRODUCTORAS_TMDB = {
  netflix: 8,
  'amazon-prime': 119,
  disney: 337,
  hulu: 15,
  hbo: 384,
  paramount: 531,
};
// Peliculas Populares.
export const obtenerPeliculasPopulares = async (page = 1) => {
  const peliculas = await axiosPeliculasPopulares(page);
  return peliculas.map(transformarPelicula);
};
// Series Populares.
export const obtenerSeriesPopulares = async (page = 1) => {
  const series = await axiosSeriesPopulares(page);
  return series.map(transformarSerie);
};
// Peliculas por Genero.
export const obtenerPeliculasPorGenero = async (genero, page = 1) => {
  const generoId = GENEROS_TMDB[genero];
  if (!generoId) throw new Error('Género no válido');
  const peliculas = await axiosPeliculasPorGenero(generoId, page);
  return peliculas.map(transformarPelicula);
};
// Peliculas por Productora.
export const obtenerPeliculasPorProductora = async (productora, page = 1) => {
  const productoraId = PRODUCTORAS_TMDB[productora];
  if (!productoraId) throw new Error('Productora no válida');
  const peliculas = await axiosPeliculasPorProductora(productoraId, page);
  return peliculas.map(transformarPelicula);
};
// Buscar Pelicula.
export const buscarPeliculas = async (query, page = 1) => {
  const peliculas = await axiosBusquedaPeliculas(query, page);
  return peliculas.map(transformarPelicula);
};










/*
// Estructura del Servicio para el FilterModal
export const tmdbService = {
  // ===============================
  // APARTADO 1: TIPO DE CONTENIDO (Inicio/Películas/Series)
  // ===============================
  obtenerPeliculas: async (page = 1) => {
    try {
      const response = await tmdbClient.get('/movie/popular', {
        params: { page },
      });
      return response.data.results.map(transformarPelicula);
    } catch (error) {
      console.error('Error al obtener películas:', error);
      throw new Error(`Error al obtener películas: ${error.message}`);
    }
  },

  obtenerSeries: async (page = 1) => {
    try {
      const response = await tmdbClient.get('/tv/popular', {
        params: { page },
      });
      return response.data.results.map(show => ({
        ...show,
        poster: show.poster_path
          ? `${BASE_IMAGE_URL}${show.poster_path}`
          : '/placeholder.jpg',
        title: show.name || show.original_name || 'Sin título',
        id: show.id,
        price: 3000, // Precio diferente para series
      }));
    } catch (error) {
      console.error('Error al obtener series:', error);
      throw new Error(`Error al obtener series: ${error.message}`);
    }
  },

  // ===============================
  // APARTADO 2: SECCIÓN (Locales / TMDb)
  // ===============================
  obtenerPeliculasPopulares: async (page = 1) => {
    try {
      const response = await tmdbClient.get('/movie/popular', {
        params: { page },
      });
      return response.data.results.map(transformarPelicula);
    } catch (error) {
      console.error('Error al obtener películas populares:', error);
      throw new Error(`Error al obtener películas populares: ${error.message}`);
    }
  },

  // ===============================
  // APARTADO 3: GÉNERO
  // ===============================
  obtenerPeliculasPorGenero: async (genero, page = 1) => {
    try {
      const generoId = GENEROS_TMDB[genero];

      // Caso especial para estrenos
      if (genero === 'estrenos') {
        const response = await tmdbClient.get('/movie/now_playing', {
          params: { page },
        });
        return response.data.results.map(transformarPelicula);
      }

      // Para otros géneros usar discover
      const response = await tmdbClient.get('/discover/movie', {
        params: {
          with_genres: generoId,
          sort_by: 'popularity.desc',
          page,
        },
      });
      return response.data.results.map(transformarPelicula);
    } catch (error) {
      console.error(`Error al obtener películas del género ${genero}:`, error);
      throw new Error(
        `Error al obtener películas del género ${genero}: ${error.message}`
      );
    }
  },

  // ===============================
  // APARTADO 4: PRODUCTORAS (Streaming)
  // ===============================
  obtenerPeliculasPorProductora: async (productora, page = 1) => {
    try {
      const productoraId = PRODUCTORAS_TMDB[productora];

      const response = await tmdbClient.get('/discover/movie', {
        params: {
          with_watch_providers: productoraId,
          watch_region: 'US', // Región para disponibilidad
          sort_by: 'popularity.desc',
          page,
        },
      });
      return response.data.results.map(transformarPelicula);
    } catch (error) {
      console.error(`Error al obtener películas de ${productora}:`, error);
      throw new Error(
        `Error al obtener películas de ${productora}: ${error.message}`
      );
    }
  },

  // ===============================
  // FUNCIÓN DE BÚSQUEDA GENERAL
  // ===============================
  buscarPeliculas: async (query, page = 1) => {
    try {
      const response = await tmdbClient.get('/search/movie', {
        params: { query, page },
      });
      return response.data.results.map(transformarPelicula);
    } catch (error) {
      console.error('Error al buscar películas:', error);
      throw new Error(`Error al buscar películas: ${error.message}`);
    }
  },
};

export default tmdbService;
*/