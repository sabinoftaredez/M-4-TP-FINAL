import Usuario from "../Models/Usuario.mjs";
import * as perfilService from "../Service/perfilService.mjs";

// Crear Perfil.
export const crearPerfilController = async (req, res) => {
    try {
        const perfil = await perfilService.crearPerfil({ ...req.body, usuario: req.user._id });
        res.status(201).json(perfil);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// Listar perfiles del usuario autenticado
export const listarPerfilesController = async (req, res) => {
    try {
        const perfiles = await perfilService.obtenerPerfilesPorUsuario(req.user._id);
        res.status(200).json(perfiles);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};
// Obtener perfil por ID
export const obtenerPerfilController = async (req, res) => {
    try {
        const perfil = await perfilService.obtenerPerfilPorId(req.params.id);
        if (!perfil) return res.status(404).json({ mensaje: "Perfil no encontrado" });
        res.status(200).json(perfil);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};
// Actualizar perfil
export const actualizarPerfilController = async (req, res) => {
    try {
        const perfil = await perfilService.actualizarPerfilPorId(req.params.id, req.body);
        if (!perfil) return res.status(404).json({ mensaje: "Perfil no encontrado" });
        res.status(200).json(perfil);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};
// Eliminar perfil
export const eliminarPerfilController = async (req, res) => {
    try {
        const perfil = await perfilService.eliminarPerfilPorId(req.params.id);
        if (!perfil) return res.status(404).json({ mensaje: "Perfil no encontrado" });
        res.status(200).json({ mensaje: "Perfil eliminado" });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};