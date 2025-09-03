import React from "react";
import { useForm } from "react-hook-form";
import { loginUsuario } from "../../services/backendService";
import { guardarToken } from "../../utils/localStorage";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { LoginBoton, VolverListaBoton } from "../../components/buttons/buttons";
import { useUsuario } from "../../context/UsuarioContext";

const LoginForm = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
    const navigate = useNavigate();
    const { login } = useUsuario();

    const onSubmit = async (data) => {
        try {
            const { data: respuesta } = await loginUsuario(data);
            if (respuesta.token) {
                guardarToken(respuesta.token);
                login(respuesta.usuario);
                toast.success("¡Login exitoso!");
                navigate("/perfiles");
            } else {
                toast.error("Login fallido. Verifica tus credenciales.");
            }
        } catch (error) {
            toast.error(
                error.response?.data?.mensaje || "Error al iniciar sesión. Intenta nuevamente."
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
                    Iniciar Sesión
                </h2>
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
                        autoFocus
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
                        {isSubmitting ? "Ingresando..." : "Iniciar Sesión"}
                    </LoginBoton>
                    <VolverListaBoton onClick={() => navigate(-1)}>
                        Volver
                    </VolverListaBoton>
                </div>
            </form>
        </div>
    );
};

export default LoginForm;