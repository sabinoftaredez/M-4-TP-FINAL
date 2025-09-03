import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { obtenerPeliculaLocalPorId, actualizarPeliculaLocal } from "../../services/backendService";
import { toast } from "react-toastify";
import { EditarItemBoton, CancelarFormBoton } from "../../components/buttons/buttons";

const EditItem = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { oscuro } = useTheme();

    const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();

    useEffect(() => {
        // Cargar datos de la película desde el backend
        const cargarPelicula = async () => {
            try {
                const pelicula = await obtenerPeliculaLocalPorId(id);
                if (pelicula) {
                    setValue("title", pelicula.title);
                    setValue("price", pelicula.price);
                    setValue("poster", pelicula.poster);
                } else {
                    toast.error("Película no encontrada");
                    navigate("/items");
                }
            } catch (error) {
                toast.error("Error al cargar la película");
                console.error("Error al cargar la película:", error);
                navigate("/items");
            }
        };
        cargarPelicula();
    }, [id, navigate, setValue]);

    const onSubmit = async (data) => {
        try {
            const resultado = await actualizarPeliculaLocal(id, data);
            if (resultado.success) {
                toast.success(resultado.message);
                navigate(`/items/${id}`);
            } else {
                toast.success(resultado.message || "Edición Exitosa");
            }
        } catch (error) {
            toast.error("Error al actualizar la película");
            console.error("Error:", error);
        }
    };

    return (
        <div className={`min-h-screen p-8 ${
            oscuro
                ? 'bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800 text-gray-200'
                : 'bg-gradient-to-br from-sky-200 via-white to-sky-100 text-gray-700'
        }`}>
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Editar Película</h1>
                <form id="editar-pelicula-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Título */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Título de la Película</label>
                        <input
                            type="text"
                            {...register("title", { required: "El título es obligatorio" })}
                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                oscuro ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                            } ${errors.title ? 'border-red-500' : ''}`}
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                        )}
                    </div>
                    {/* Poster */}
                    <div>
                        <label className="block text-sm font-medium mb-2">URL del Poster</label>
                        <input
                            type="text"
                            {...register("poster", { required: "La URL del poster es obligatoria" })}
                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                oscuro ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                            } ${errors.poster ? 'border-red-500' : ''}`}
                        />
                        {errors.poster && (
                            <p className="text-red-500 text-sm mt-1">{errors.poster.message}</p>
                        )}
                    </div>
                    {/* Precio */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Precio</label>
                        <input
                            type="number"
                            min="0"
                            step="100"
                            {...register("price", { required: "El precio es obligatorio", valueAsNumber: true })}
                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                oscuro ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                            } ${errors.price ? 'border-red-500' : ''}`}
                        />
                        {errors.price && (
                            <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
                        )}
                    </div>
                </form>
                {/* Botones fuera del formulario */}
                <div className="flex gap-4 mt-6">
                    <EditarItemBoton
                        texto={isSubmitting ? "Actualizando..." : "Actualizar Película"}
                        form="editar-pelicula-form"
                        disabled={isSubmitting}
                    />
                    <CancelarFormBoton onClick={() => navigate(`/items/${id}`)} />
                </div>
            </div>
        </div>
    );
};
export default EditItem;