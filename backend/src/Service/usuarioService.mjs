import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as usuarioRepository from "../Repository/usuarioRepository.mjs";
import { firmarJWT } from "../Utils/jwt.mjs";

// Registro de Usuario.
export const registroUsuario = async ({ nombre, email, password, rol }, usuarioAutenticado = null) => {
    const usuarioExistente = await usuarioRepository.buscarUsuarioPorEmail(email);
    if (usuarioExistente) {
        return { success: false, message: "El usuario ya está registrado." };
    }
    // Primer usuario - Dueño.
    const hayDueno = await usuarioRepository.existeDueno();
    let rolFinal = "estandar";
    if (!hayDueno && rol === "dueno") {
        rolFinal = "dueno";
    } else if ( usuarioAutenticado && usuarioAutenticado.rol === "dueno" && ["dueno", "estandar", "nino"].includes(rol)) {
        rolFinal = rol;
    }
    // Hashear contraseña - bcrypt.
    const hashedPassword = await bcrypt.hash(password, 10);
    const nuevoUsuario = await usuarioRepository.crearUsuario({
        nombre,
        email,
        password: hashedPassword,
        rol: rolFinal
    });
    return { success: true, message: "Usuario registrado exitosamente.", data: nuevoUsuario };
};
// Login de Usuario.
export const loginUsuario = async ({ email, password }) => {
    const usuario = await usuarioRepository.buscarUsuarioPorEmail(email);
    if (!usuario) return { success: false, message: "Credenciales inválidas." };
    const passwordMatch = await bcrypt.compare(password, usuario.password);
    if (!passwordMatch) return { success: false, message: "Credenciales inválidas." };
    const token = firmarJWT({ id: usuario.id, rol: usuario.rol });
    return { success: true, message: "Login exitoso.", data: { token }, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol } };
};
// Obtener todos los usuarios.
export const obtenerUsuarios = async () => usuarioRepository.obtenerUsuarios();
// Obtener usuario por ID.
export const obtenerUsuarioPorId = async (id) => usuarioRepository.obtenerUsuarioPorId(id);
// Actualizar usuario por ID.
export const actualizarUsuarioPorId = async (id, data) => usuarioRepository.actualizarUsuarioPorId(id, data);
// Eliminar usuario por ID.
export const eliminarUsuarioPorId = async (id) => usuarioRepository.eliminarUsuarioPorId(id);