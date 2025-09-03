import React, { useEffect, useState } from "react";
import { listarPerfiles, crearPerfil, actualizarPerfil, eliminarPerfil } from "../services/backendService";
import { toast } from "react-toastify";
import { useTheme } from "../context/ThemeContext";
import PerfilesCards from "../components/tools/PerfilesCards";
import { CrearPerfilBoton } from "../components/buttons/buttons";
import { useNavigate } from "react-router-dom";

const Perfiles = () => {
const { oscuro } = useTheme();
const [perfiles, setPerfiles] = useState([]);
const [nuevoNombre, setNuevoNombre] = useState("");
const [nuevoTipo, setNuevoTipo] = useState(""); // "adulto" o "nino"
const [editando, setEditando] = useState(null);
const [editNombre, setEditNombre] = useState("");
const [editTipo, setEditTipo] = useState("");
const navigate = useNavigate();
// Selección de perfil: guarda en localStorage y navega a home
    const handleSeleccionarPerfil = (perfil) => {
    localStorage.setItem("perfilSeleccionado", JSON.stringify(perfil));
    navigate("/items");
    };

useEffect(() => {
    cargarPerfiles();
}, []);

const cargarPerfiles = async () => {
    try {
        const { data } = await listarPerfiles();
        setPerfiles(data);
    } catch {
        toast.error("Error al cargar perfiles");
    }
};

const handleCrear = async () => {
    // 1. Valida los campos requeridos
    if (!nuevoTipo) {
        toast.error("Selecciona un tipo de perfil");
        return;
    }
    if (!nuevoNombre.trim()) {
        toast.error("El nombre es obligatorio");
        return;
    }

    // 2. Construye el objeto con los campos exactos que espera el backend
    const payload = {
        tipo: nuevoTipo,         // "adulto" o "nino"
        nombre: nuevoNombre      // Nombre del perfil
    };

    try {
    // 3. Llama al endpoint y maneja el error real del backend
        await crearPerfil(payload);
        toast.success("Perfil creado");
        setNuevoTipo("");
        setNuevoNombre("");
        cargarPerfiles();
    } catch (err) {
        const mensaje = err?.response?.data?.mensaje || err?.response?.data?.error || "Error al crear perfil";
        toast.error(mensaje);
        console.error("Error al crear perfil:", err?.response?.data);
    }
};

const handleEditar = (perfil) => {
    setEditando(perfil._id);
    setEditNombre(perfil.nombre);
    setEditTipo(perfil.tipo);
};

const handleGuardar = async (perfil) => {
    if (!editTipo) {
        toast.error("Selecciona un tipo de perfil");
        return;
    }
    if (!editNombre.trim()) {
        toast.error("El nombre es obligatorio");
        return;
    }
    try {
        await actualizarPerfil(perfil._id, { nombre: editNombre, tipo: editTipo });
        toast.success("Perfil actualizado");
        setEditando(null);
        setEditNombre("");
        setEditTipo("");
        cargarPerfiles();
    } catch {
        toast.error("Error al actualizar perfil");
    }
};

const handleEliminar = async (perfil) => {
    if (!window.confirm("¿Eliminar este perfil?")) return;
    try {
        await eliminarPerfil(perfil._id);
        toast.success("Perfil eliminado");
        cargarPerfiles();
    } catch {
        toast.error("Error al eliminar perfil");
    }
};

// Simulación: el dueño es el primer perfil (ajustar según auth real)
const ownerId = perfiles[0]?._id;

    return (
    <div
    className={`min-h-screen py-12 px-4 ${
        oscuro ? "bg-slate-900" : "bg-gradient-to-br from-blue-100 to-sky-200"
    }`}
    >
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">
            Perfiles
        </h1>
        <div className="flex flex-wrap gap-8 justify-center mb-12">
            <PerfilesCards
                perfiles={perfiles}
                editando={editando}
                editNombre={editNombre}
                setEditNombre={setEditNombre}
                editTipo={editTipo}
                setEditTipo={setEditTipo}
                onEdit={handleEditar}
                onGuardar={handleGuardar}
                onCancelar={() => setEditando(null)}
                onDelete={handleEliminar}
                ownerId={ownerId}
                onSeleccionar={handleSeleccionarPerfil}
            />
        {/* Card para crear perfil */}
        <div className="flex flex-col items-center justify-center p-6 rounded-xl shadow-lg border-2 border-dashed border-blue-400 bg-white min-w-[200px]">
            <input
                className="mb-2 px-4 py-2 rounded border"
                placeholder="Nuevo perfil"
                value={nuevoNombre}
                onChange={(e) => setNuevoNombre(e.target.value)}
            />
            <select
                className="mb-2 px-4 py-2 rounded border"
                value={nuevoTipo}
                onChange={(e) => setNuevoTipo(e.target.value)}
            >
                <option value="">Selecciona un tipo</option>
                <option value="adulto">Adulto</option>
                <option value="nino">Niño</option>
            </select>
            <CrearPerfilBoton onClick={handleCrear} />
        </div>
        </div>
    </div>
    );
};

export default Perfiles;
