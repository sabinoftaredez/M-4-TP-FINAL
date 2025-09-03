// Ejemplo de middleware para validar parámetros de page
export function validarPageQuery(req, res, next) {
    const page = req.query.page;
    if (page && (!Number.isInteger(Number(page)) || Number(page) < 1)) {
        return res.status(400).json({ error: 'El parámetro page debe ser un número entero mayor a 0.' });
    }
    next();
};