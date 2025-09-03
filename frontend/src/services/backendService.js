import axios from 'axios';
import { toast } from 'react-toastify';
import { cargarToken } from '../utils/localStorage';

const BACKEND_API_URL = import.meta.env.VITE_BACKEND_API_URL;

if (!BACKEND_API_URL) {
    console.error('❌ Error: VITE_BACKEND_API_URL no está configurada en .env');
}

const backendClient = axios.create({
    baseURL: BACKEND_API_URL,
    timeout: 10000,
    withCredentials: true,
});

// Interceptor para adjuntar el token JWT en cada request si existe
backendClient.interceptors.request.use(
    (config) => {
        const token = cargarToken();
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);
// Mensaje de error global 401 - No autorizado.
backendClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            toast.error('⚠️ Sesión expirada o no tienes autorización. Por favor, inicia sesión nuevamente.');
        }
        console.error('Error en la respuesta del backend:', error);
        return Promise.reject(error);
    }
);

// --- Usuarios / Auth ---
export const registrarUsuario = (datos) => backendClient.post('/usuarios/registro', datos);
export const loginUsuario = (credenciales) => backendClient.post('/usuarios/login', credenciales);
export const obtenerUsuarioPorId = (id) => backendClient.get(`/usuarios/${id}`);
export const actualizarUsuario = (id, datos) => backendClient.put(`/usuarios/${id}`, datos);
export const eliminarUsuario = (id) => backendClient.delete(`/usuarios/${id}`);

// --- Perfiles ---
export const crearPerfil = (datos) => backendClient.post('/perfiles', datos);
export const listarPerfiles = () => backendClient.get('/perfiles');
export const obtenerPerfilPorId = (id) => backendClient.get(`/perfiles/${id}`);
export const actualizarPerfil = (id, datos) => backendClient.put(`/perfiles/${id}`, datos);
export const eliminarPerfil = (id) => backendClient.delete(`/perfiles/${id}`);

// --- Películas Locales ---
export const listarPeliculasLocales = (params) => backendClient.get('/peliculas', { params });
export const buscarPeliculasLocales = (termino) => backendClient.get(`/peliculas/buscar?termino=${termino}`);
export const obtenerPeliculaLocalPorId = (id) => backendClient.get(`/peliculas/${id}`);
export const crearPeliculaLocal = (datos) => backendClient.post('/peliculas', datos);
export const actualizarPeliculaLocal = (id, datos) => backendClient.put(`/peliculas/${id}`, datos);
export const eliminarPeliculaLocal = (id) => backendClient.delete(`/peliculas/${id}`);

// --- Películas TMDB ---
export const buscarPeliculas = (query) => backendClient.get('tmdb/buscar', { params: { query } });
export const obtenerPeliculasPopulares = (query) => backendClient.get('tmdb/peliculas-populares', { params: { query } });
export const obtenerSeriesPopulares = (query) => backendClient.get('tmdb/series-populares', { params: { query } });
export const obtenerPeliculasPorGenero = (genero) => backendClient.get(`tmdb/peliculas-genero/${genero}`);
export const obtenerPeliculasPorProductora = (productora) => backendClient.get(`tmdb/peliculas-productora/${productora}`);

// --- Watchlist ---
export const agregarAWL = (datos) => backendClient.post('/watchlist', datos);
export const obtenerWatchlist = (perfilId) => backendClient.get(`/watchlist/${perfilId}`);
export const eliminarDeWL = (perfilId, peliculaId) => backendClient.delete(`/watchlist/${perfilId}/${peliculaId}`);
export const limpiarWatchlist = (perfilId) => backendClient.delete(`/watchlist/${perfilId}`);

// --- Carrito ---
export const obtenerCarrito = () => backendClient.get('/carrito');
export const agregarAlCarrito = (datos) => backendClient.post('/carrito', datos);
export const eliminarDelCarrito = (objectId) => backendClient.delete(`/carrito/${objectId}`);
export const vaciarCarrito = () => backendClient.delete('/carrito');

export default backendClient;