// Validar datos de perfil
export function validarPerfil(req, res, next) {
    const { nombre, tipo } = req.body;
    if (!nombre || typeof nombre !== "string" || !nombre.trim()) {
        return res.status(400).json({ mensaje: "El nombre es obligatorio." });
    }
    if (!["adulto", "nino"].includes(tipo)) {
        return res.status(400).json({ mensaje: "El tipo debe ser 'adulto' o 'nino'." });
    }
    next();
};