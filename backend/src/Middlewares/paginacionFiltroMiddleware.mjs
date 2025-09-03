// Middleware para validar y normalizar filtros y paginación
export function paginacionFiltroMiddleware(req, res, next) {
  // Paginación
    const page = parseInt(req.query.page) > 0 ? parseInt(req.query.page) : 1;
    const limit = parseInt(req.query.limit) > 0 ? parseInt(req.query.limit) : 10;
    req.paginacion = { page, limit };

  // Filtros avanzados (ejemplo: por género y precio)
    const filtros = {};
    if (req.query.genero) filtros.genero = req.query.genero;
    if (req.query.precioMin) filtros.price = { ...filtros.price, $gte: Number(req.query.precioMin) };
    if (req.query.precioMax) filtros.price = { ...filtros.price, $lte: Number(req.query.precioMax) };
  // Agrega más filtros según tu modelo

    req.filtros = filtros;
    next();
};