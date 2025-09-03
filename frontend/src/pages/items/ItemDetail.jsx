import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { obtenerPeliculaLocalPorId, eliminarPeliculaLocal } from "../../services/backendService";
import { toast } from "react-toastify";
import { EliminarItemBoton, VolverListaBoton } from "../../components/buttons/buttons";

const ItemDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { oscuro } = useTheme();
    const [pelicula, setPelicula] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const cargarPelicula = async () => {
            try {
                const data = await obtenerPeliculaLocalPorId(id);
                if (data) {
                    setPelicula(data);
                } else {
                    toast.error("Película no encontrada");
                    navigate("/items");
                }
            } catch (error) {
                toast.error("Error al cargar la película");
                console.error("Error:", error);
                navigate("/items");
            } finally {
                setCargando(false);
            }
        };
        cargarPelicula();
    }, [id, navigate]);

    const handleEliminar = async () => {
        try {
            const resultado = await eliminarPeliculaLocal(id);
            if (resultado.success) {
                toast.success(resultado.message);
                navigate("/items");
            } else {
                toast.error(resultado.message || "Error al eliminar la película");
            }
        } catch (error) {
            toast.error("Error al eliminar la película");
            console.error("Error:", error);
        }
    };

    if (cargando) {
        return <div className="text-center py-10">Cargando...</div>;
    }

    if (!pelicula) {
        return null;
    }

    return (
        <div className={`min-h-screen p-8 ${
            oscuro
                ? 'bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800 text-gray-200'
                : 'bg-gradient-to-br from-sky-200 via-white to-sky-100 text-gray-700'
        }`}>
            <div className="max-w-xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">{pelicula.title}</h1>
                <img
                    src={pelicula.poster}
                    alt={pelicula.title}
                    className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <p className="text-lg mb-4">Precio: <span className="font-semibold">${pelicula.price}</span></p>
                <div className="flex gap-4 mt-8">
                    <EliminarItemBoton onClick={handleEliminar} />
                    <VolverListaBoton onClick={() => navigate("/items")} />
                </div>
            </div>
        </div>
    );
};

export default ItemDetail;