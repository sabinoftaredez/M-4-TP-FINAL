import jwt from 'jsonwebtoken';
import Usuario from '../Models/Usuario.mjs';

// Middleware para autenticar el token JWT.
export const autenticarToken = async (req, res, next) => {
    const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    console.log("Authorization Header:", authHeader);
    console.log("Token extraido:", token);

    if (!token) {
        console.log("Token no proporcionado");
        return res.status(401).json({ mensaje: "Token Requerido"});
    }
    try {
        console.log("Verificando token...", JWT_SECRET);
        const payload = jwt.verify(token, JWT_SECRET);
        console.log("Payload del token:", payload);
        const usuario = await Usuario.findById(payload.id);
        if (!usuario) {
            console.log("Usuario no encontrado para el ID en el token:", payload.id);
            return res.status(401).json({ mensaje: "Usuario no encontrado" });
        }
        req.user = usuario;
        next();
    } catch (error) {
        console.error("Error al verificar el token:", error);
        return res.status(403).json({ mensaje: "Token inválido o Expirado" });
    }
};
// Middleware para verificar el rol de usuario.
export const autorizarRoles = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.rol)) {
        console.log(`Acceso denegado para el rol: ${req.user.rol}. Se requieren roles: ${roles}`);
        return res.status(403).json({ mensaje: "Acceso Denegado: Rol Insuficiente" });
    }
    next();
};