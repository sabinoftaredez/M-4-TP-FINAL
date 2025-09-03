import * as watchlistRepository from "../Repository/watchlistRepository.mjs";

// Agregar película
export const agregarAWL = (datos) => watchlistRepository.agregarAWL(datos);
// Listar watchlist de un perfil
export const obtenerWatchlistPorPerfil = (perfilId) => watchlistRepository.obtenerWatchlistPorPerfil(perfilId);
// Eliminar película
export const eliminarDeWL = (perfilId, peliculaId) => watchlistRepository.eliminarDeWL(perfilId, peliculaId);
// Limpiar toda la watchlist
export const limpiarWatchlist = (perfilId) => watchlistRepository.limpiarWatchlist(perfilId);