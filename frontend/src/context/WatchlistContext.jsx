/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useCallback } from "react";
import backendService from "../services/backendService";

// Crear el contexto coordinador
const WatchlistContext = createContext();
// Provider del contexto coordinador
export const WatchlistProvider = ({ children }) => {
  const [carrito, setCarrito] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  // Obtener los datos desde el Backend.
  const obtenerCarrito = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await backendService.get("/carrito");
      setCarrito(data.data);
    } catch (error) {
      setError("Error al obtener el carrito");
      console.error(error);
    } finally {
      setCargando(false);
    }
  }, []);

  // Agregar pelicula al Carrito.
  const agregarAlCarrito = useCallback(async (pelicula) => {
    setCargando(true);
    setError(null);
    try {
      const data = await backendService.post("/carrito", pelicula);
      setCarrito(data.data);
    } catch (error) {
      setError("Error al agregar al carrito");
      console.error(error);
    } finally {
      setCargando(false);
    }
  }, []);

  // Eliminar pelicula del Carrito.
  const eliminarDelCarrito = useCallback(async (objectId) => {
    setCargando(true);
    setError(null);
    try {
      const data = await backendService.delete(`/carrito/${objectId}`);
      setCarrito(data.data);
    } catch (error) {
      setError("Error al eliminar del carrito");
      console.error(error);
    } finally {
      setCargando(false);
    }
  }, []);

  // Vaciar Carrito.
  const vaciarCarrito = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await backendService.delete("/carrito");
      setCarrito(data.data);
    } catch (error) {
      setError("Error al vaciar el carrito");
      console.error(error);
    } finally {
      setCargando(false);
    }
  }, []);

  // Solo UI: podrías agregar estados para mostrar/ocultar modal, etc.
  const value = {
    carrito,
    items: carrito && Array.isArray(carrito.items) ? carrito.items : [],
    total: carrito ? carrito.total : 0,
    cargando,
    error,
    obtenerCarrito,
    agregarAlCarrito,
    eliminarDelCarrito,
    vaciarCarrito,
  };
  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
};
// Hook personalizado para usar el contexto
export const useWatchlistContext = () => {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error(
      "useWatchlistContext debe usarse dentro de WatchlistProvider"
    );
  }
  return context;
};
