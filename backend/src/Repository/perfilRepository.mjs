import Perfil from "../Models/Perfil.mjs";
// Crear Perfil.
export const crearPerfil = (datos) => new Perfil(datos).save();
// Listar Perfil de un usuario.
export const obtenerPerfilesPorUsuario = (usuarioId) => Perfil.find({ usuario: usuarioId });
// Obtener Perfil por ID.
export const obtenerPerfilPorId = (perfilId) => Perfil.findById(perfilId).populate("usuario");
// Actualizar Perfil por ID.
export const actualizarPerfilPorId = (perfilId, datos) => Perfil.findByIdAndUpdate(perfilId, datos, { new: true });
// Eliminar Perfil por ID.
export const eliminarPerfilPorId = (perfilId) => Perfil.findByIdAndDelete(perfilId);