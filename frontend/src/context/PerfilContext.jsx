/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const PerfilContext = createContext();

export const PerfilProvider = ({ children }) => {
const [perfiles, setPerfiles] = useState([]);
const [perfilActivo, setPerfilActivo] = useState(null);
const cambiarPerfil = (perfil) => setPerfilActivo(perfil);

return (
    <PerfilContext.Provider value={{ perfiles, setPerfiles, perfilActivo, cambiarPerfil }}>
        {children}
    </PerfilContext.Provider>
    );
};

// Hook personalizado
export const usePerfil = () => {
    const context = useContext(PerfilContext);
    if (!context) {
        throw new Error("usePerfil debe ser usado dentro de PerfilProvider");
    }
    return context;
};