import * as watchlistService from "../Service/watchlistService.mjs";

// Agregar película a la watchlist
export const agregarAWLController = async (req, res) => {
    try {
        const wl = await watchlistService.agregarAWL(req.body);
        res.status(201).json(wl);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};
// Listar watchlist de un perfil
export const obtenerWatchlistController = async (req, res) => {
    try {
        const wl = await watchlistService.obtenerWatchlistPorPerfil(req.params.perfilId);
        res.status(200).json(wl);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};
// Eliminar película de la watchlist
export const eliminarDeWLController = async (req, res) => {
    try {
        await watchlistService.eliminarDeWL(req.params.perfilId, req.params.peliculaId);
        res.status(200).json({ mensaje: "Película eliminada de la watchlist" });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};
// Limpiar toda la watchlist de un perfil
export const limpiarWatchlistController = async (req, res) => {
    try {
        await watchlistService.limpiarWatchlist(req.params.perfilId);
        res.status(200).json({ mensaje: "Watchlist vaciada" });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};