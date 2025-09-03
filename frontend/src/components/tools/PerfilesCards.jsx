import React from "react";
import { ActualizarPerfilBoton, EliminarPerfilBoton } from "../buttons/buttons";
import { useTheme } from "../../context/ThemeContext";

const PerfilesCards = ({
    perfiles, editando, editNombre, setEditNombre, onEdit, onGuardar, onCancelar, onDelete, ownerId, onSeleccionar, editTipo, setEditTipo
}) => {
const { oscuro } = useTheme();
    return (
    <>
        {perfiles.map((perfil) => (
            <div key={perfil._id}>
                {editando === perfil._id ? (
            <div className="flex flex-col items-center p-6 rounded-xl shadow-lg border-2 bg-yellow-50">
                <input
                    className="mb-2 px-4 py-2 rounded border"
                    value={editNombre}
                    onChange={(e) => setEditNombre(e.target.value)}
                />
                <select
                className="mb-2 px-4 py-2 rounded border"
                value={editTipo}
                onChange={(e) => setEditTipo(e.target.value)}
            >
                <option value="">Selecciona un tipo</option>
                <option value="adulto">Adulto</option>
                <option value="nino">Niño</option>
            </select>
            <div className="flex gap-2">
                <ActualizarPerfilBoton onClick={() => onGuardar(perfil)} />
                <EliminarPerfilBoton onClick={onCancelar} />
            </div>
            </div>
            ) : (
            <div className={`flex flex-col items-center p-6 rounded-xl shadow-lg transition-all border-2 cursor-pointer ${
                oscuro
                    ? "bg-slate-800 border-blue-600/30 text-gray-200 hover:bg-blue-900"
                    : "bg-white border-sky-300 text-gray-800 hover:bg-sky-200"
                }`}
                onClick={() => onSeleccionar(perfil)}
                title="Seleccionar perfil"
            >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-yellow-400 flex items-center justify-center text-3xl font-bold mb-4">
                {perfil.avatar || perfil.nombre?.charAt(0) || "?"}
            </div>
                <div className="font-semibold text-lg mb-2">{perfil.nombre}</div>
                <div className="flex gap-2 mt-2">
                    <ActualizarPerfilBoton
                    onClick={(e) => {
                        e.stopPropagation();
                        onEdit(perfil);
                    }}
                />
                    {perfil._id === ownerId && (
                    <EliminarPerfilBoton
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(perfil);
                    }}
                    />
                    )}
                </div>
            </div>
            )}
            </div>
        ))}
    </>
    );
};

export default PerfilesCards;
