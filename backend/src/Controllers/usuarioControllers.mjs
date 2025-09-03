import * as usuarioService from '../Service/usuarioService.mjs';

// Registro Primordial.
export const registrarUsuarioPorDuenoController = async (req, res) => {
    try {
        const usuarioAutenticado = req.usuario;
        const resultado = await usuarioService.registroUsuario(req.body, usuarioAutenticado);
        if (!resultado.success) return res.status(400).json({ mensaje: resultado.message });
        return res.status(201).json({ mensaje: "Usuario registrado exitosamente.", usuario: resultado.data });
    } catch (error) {
        console.error("Error al registrar usuario:", error);
        return res.status(500).json({ mensaje: "Error interno del servidor." });
    }
};

// Registro Publico - Salvo la primera Registración.
export const registrarUsuarioController = async (req, res) => {
    try {
        const resultado = await usuarioService.registroUsuario(req.body);
        if (!resultado.success) return res.status(400).json({ mensaje: resultado.message });
        return res.status(201).json({ mensaje: "Usuario registrado exitosamente.", usuario: resultado.data });
    } catch (error) {
        console.error("Error al registrar usuario:", error);
        return res.status(500).json({ mensaje: "Error interno del servidor." });
    }
};
// Login.
export const loginUsuarioController = async (req, res) => {
    try {
        const resultado = await usuarioService.loginUsuario(req.body);
        if (!resultado.success) {
            return res.status(400).json({ mensaje: resultado.message });
        }
        return res.status(200).json({ token: resultado.data.token, usuario: resultado.usuario, mensaje: "Usuario Logueado Exitosamente." });
    } catch (error) {
        console.error("Error en el Logueo de Usuario:", error);
        return res.status(500).json({ mensaje: "Error interno del servidor." });
    }
};
// Obtener todos los usuarios
export const obtenerUsuariosController = async (req, res) => {
    try {
        const usuarios = await usuarioService.obtenerUsuarios();
        return res.status(200).json(usuarios);
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        return res.status(500).json({ mensaje: "Error interno del servidor." });
    }
};

// Obtener usuario por ID
export const obtenerUsuarioPorIdController = async (req, res) => {
    try {
        const usuario = await usuarioService.obtenerUsuarioPorId(req.params.id);
        if (!usuario) {
            return res.status(404).json({ mensaje: "Usuario no encontrado." });
        }
        return res.status(200).json(usuario);
    } catch (error) {
        console.error("Error al obtener usuario:", error);
        return res.status(500).json({ mensaje: "Error interno del servidor." });
    }
};

// Actualizar usuario por ID
export const actualizarUsuarioPorIdController = async (req, res) => {
    try {
        const usuarioActualizado = await usuarioService.actualizarUsuarioPorId(req.params.id, req.body);
        if (!usuarioActualizado) {
            return res.status(404).json({ mensaje: "Usuario no encontrado." });
        }
        return res.status(200).json({ mensaje: "Usuario actualizado exitosamente.", usuario: usuarioActualizado });
    } catch (error) {
        console.error("Error al actualizar usuario:", error);
        return res.status(500).json({ mensaje: "Error interno del servidor." });
    }
};

// Eliminar usuario por ID
export const eliminarUsuarioPorIdController = async (req, res) => {
    try {
        const usuarioEliminado = await usuarioService.eliminarUsuarioPorId(req.params.id);
        if (!usuarioEliminado) {
            return res.status(404).json({ mensaje: "Usuario no encontrado." });
        }
        return res.status(200).json({ mensaje: "Usuario eliminado exitosamente." });
    } catch (error) {
        console.error("Error al eliminar usuario:", error);
        return res.status(500).json({ mensaje: "Error interno del servidor." });
    }
};