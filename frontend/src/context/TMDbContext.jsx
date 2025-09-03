/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext } from 'react';

// Crear el contexto coordinador
const TMDbContext = createContext();
// Provider del contexto coordinador
export const TMDbProvider = ({ children }) => {
  // Solo UI: podrías agregar estados para mostrar/ocultar modal, etc.
    const value = {};
      return (
        <TMDbContext.Provider value={value}>{children}</TMDbContext.Provider>
      );
    };

export const useTMDb = () => {
    const context = useContext(TMDbContext);
      if (!context) {
        throw new Error('useTMDb debe ser usado dentro de TMDbProvider');
      }
      return context;
    };
