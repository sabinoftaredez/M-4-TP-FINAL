import * as perfilRepository from "../Repository/perfilRepository.mjs";

// Crear Perfil.
export const crearPerfil = (datos) => perfilRepository.crearPerfil(datos);
// Listar Perfiles de un usuario.
export const obtenerPerfilesPorUsuario = (usuarioId) => perfilRepository.obtenerPerfilesPorUsuario(usuarioId);
// Obtener Perfil por ID.
export const obtenerPerfilPorId = (perfilId) => perfilRepository.obtenerPerfilPorId(perfilId);
// Actualizar Perfil por ID.
export const actualizarPerfilPorId = (perfilId, datos) => perfilRepository.actualizarPerfilPorId(perfilId, datos);
// Eliminar Perfil por ID.
export const eliminarPerfilPorId = (perfilId) => perfilRepository.eliminarPerfilPorId(perfilId);