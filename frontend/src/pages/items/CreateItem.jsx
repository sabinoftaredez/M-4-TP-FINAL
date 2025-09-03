import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { toast } from "react-toastify";
import { CrearItemBoton, CancelarFormBoton } from "../../components/buttons/buttons";
import { crearPeliculaLocal } from "../../services/backendService";

const CreateItem = () => {
    const { oscuro } = useTheme();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

    const onSubmit = async (data) => {
        try {
            const resultado = await crearPeliculaLocal(data);
            if (resultado.success) {
                toast.success(resultado.message);
                navigate("/items");
            } else {
                toast.success(resultado.message || "Pelicula Agregada Con Éxito");
            }
        } catch (error) {
            toast.error("Error al crear la película");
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
                <h1 className="text-3xl font-bold mb-8">Crear Nueva Película</h1>
                <form id="crear-pelicula-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Título */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Título de la Película</label>
                        <input
                            type="text"
                            {...register("title", { required: "El título es obligatorio" })}
                            className={`w-full px-4 py-3 rounded-md border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors duration-200 ${
                                oscuro ? 'bg-slate-900 border-blue-900 text-gray-200 placeholder-gray-400' : 'bg-white border-sky-200 text-gray-700 placeholder-gray-500'
                            } ${errors.title ? 'border-red-500' : ''}`}
                            placeholder="Ingresa el título de la película"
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
                            className={`w-full px-4 py-3 rounded-md border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors duration-200 ${
                                oscuro ? 'bg-slate-900 border-blue-900 text-gray-200 placeholder-gray-400' : 'bg-white border-sky-200 text-gray-700 placeholder-gray-500'
                            } ${errors.poster ? 'border-red-500' : ''}`}
                            placeholder="/img.jpg"
                        />
                        {errors.poster && (
                            <p className="text-red-500 text-sm mt-1">{errors.poster.message}</p>
                        )}
                    </div>
                    {/* Precio */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Precio de la Película</label>
                        <input
                            type="number"
                            min="0"
                            step="100"
                            {...register("price", { required: "El precio es obligatorio", valueAsNumber: true })}
                            className={`w-full px-4 py-3 rounded-md border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors duration-200 ${
                                oscuro ? 'bg-slate-900 border-blue-900 text-gray-200 placeholder-gray-400' : 'bg-white border-sky-200 text-gray-700 placeholder-gray-500'
                            } ${errors.price ? 'border-red-500' : ''}`}
                            placeholder="2500"
                        />
                        {errors.price && (
                            <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
                        )}
                    </div>
                     {/* Botón formulario */}
                <div className="flex gap-4 mt-6">
                    <CrearItemBoton
                        texto={isSubmitting ? "Creando..." : "Crear Película"}
                        form="crear-pelicula-form"
                        disabled={isSubmitting}
                    />
                    <CancelarFormBoton onClick={() => navigate('/items')} />
                </div>
                </form>
            </div>
        </div>
    );
};
export default CreateItem;