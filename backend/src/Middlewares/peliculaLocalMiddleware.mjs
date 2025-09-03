// Middleware para validar los campos obligatorios y el precio en creación y actualización de películas locales
export function validarPeliculaLocal(req, res, next) {
const { title, poster, price } = req.body;
console.log("Middleware validarPeliculaLocal - body:", req.body);
if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ message: "El título es obligatorio." });
}
if (!poster || typeof poster !== "string" || !poster.trim()) {
    return res.status(400).json({ message: "El poster es obligatorio." });
}
if (price === undefined || isNaN(price) || Number(price) <= 0) {
    return res
        .status(400)
        .json({ message: "El precio es obligatorio y debe ser mayor a 0." });
}

next();
}
