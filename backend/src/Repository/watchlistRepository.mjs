import Watchlist from "../Models/watchlist.mjs";

// Agregar película a la watchlist de un perfil
export const agregarAWL = (datos) => new Watchlist(datos).save();
// Listar watchlist de un perfil
export const obtenerWatchlistPorPerfil = (perfilId) => Watchlist.find({ perfil: perfilId });
// Eliminar película de la watchlist
export const eliminarDeWL = (perfilId, peliculaId) => Watchlist.findOneAndDelete({ perfil: perfilId, peliculaId });
// Limpiar toda la watchlist de un perfil
export const limpiarWatchlist = (perfilId) => Watchlist.deleteMany({ perfil: perfilId });