import Usuario from "../Models/Usuario.mjs";

// Saber si existe algún usuario dueño.
export const existeDueno = async () => {
    return await Usuario.exists({ rol: "dueno" })
};
// Crear Usuario.
export const crearUsuario = (datos) => {
    const usuario = new Usuario(datos);
    return usuario.save();
};
// Buscar Usuario por ID.
export const buscarUsuarioPorId = (id) => Usuario.findById(id);
// Buscar Usuario por Email.
export const buscarUsuarioPorEmail = (email) => Usuario.findOne({ email });

// Obtener todos los usuarios
export const obtenerUsuarios = () => Usuario.find();

// Actualizar usuario por ID
export const actualizarUsuarioPorId = (id, datos) => Usuario.findByIdAndUpdate(id, datos, { new: true });

// Eliminar usuario por ID
export const eliminarUsuarioPorId = (id) => Usuario.findByIdAndDelete(id);