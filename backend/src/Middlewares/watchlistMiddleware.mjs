// Validar datos de entrada para agregar a la watchlist
export function validarWatchlist(req, res, next) {
    const { perfil, peliculaId } = req.body;
    if (!perfil || typeof perfil !== "string") {
        return res.status(400).json({ mensaje: "El perfil es obligatorio." });
    }
    if (!peliculaId || typeof peliculaId !== "string") {
        return res.status(400).json({ mensaje: "El ID de la película es obligatorio." });
    }
    next();
};