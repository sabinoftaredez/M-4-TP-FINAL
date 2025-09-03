/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const UsuarioContext = createContext();

export const UsuarioProvider = ({ children }) => {
const [usuario, setUsuario] = useState(null);
const login = (userData) => setUsuario(userData);
const logout = () => setUsuario(null);

return (
    <UsuarioContext.Provider value={{ usuario, login, logout }}>
        {children}
    </UsuarioContext.Provider>
    );
};

// Hook personalizado
export const useUsuario = () => {
    const context = useContext(UsuarioContext);
    if (!context) {
        throw new Error("useUsuario debe ser usado dentro de UsuarioProvider");
    }
    return context;
};