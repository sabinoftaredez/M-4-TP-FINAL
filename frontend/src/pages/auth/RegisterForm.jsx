import React from "react";
import { useForm } from "react-hook-form";
import { registrarUsuario } from "../../services/backendService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { LoginBoton, VolverListaBoton } from "../../components/buttons/buttons";

const RegisterForm = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        const datosRegistro = { ...data, rol: "dueno"}
        try {
            await registrarUsuario(datosRegistro);
            toast.success("¡Registro exitoso! Ahora puedes iniciar sesión.");
            navigate("/login");
        } catch (error) {
            toast.error(
                error.response?.data?.mensaje || "Error al registrarse. Intenta nuevamente."
            );
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-sky-700">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-800">
                    Crear Cuenta
                </h2>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Nombre</label>
                    <input
                        type="text"
                        {...register("nombre", { required: "El nombre es obligatorio" })}
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        autoFocus
                    />
                    {errors.nombre && (
                        <p className="text-red-500 text-sm mt-1">{errors.nombre.message}</p>
                    )}
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Email</label>
                    <input
                        type="email"
                        {...register("email", {
                            required: "El email es obligatorio",
                            pattern: {
                                value: /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/,
                                message: "Email inválido"
                            }
                        })}
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Contraseña</label>
                    <input
                        type="password"
                        {...register("password", {
                            required: "La contraseña es obligatoria",
                            minLength: { value: 6, message: "Mínimo 6 caracteres" }
                        })}
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                    )}
                </div>
                <div className="flex gap-4">
                    <LoginBoton type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Registrando..." : "Aceptar"}
                    </LoginBoton>
                    <VolverListaBoton onClick={() => navigate(-1)}>
                        Volver
                    </VolverListaBoton>
                </div>
            </form>
        </div>
    );
};

export default RegisterForm;