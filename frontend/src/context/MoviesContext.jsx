/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from "react";
import {
  listarPeliculasLocales,
  buscarPeliculasLocales,
  obtenerPeliculasPorGenero,
  obtenerPeliculasPorProductora,
  buscarPeliculas,
  obtenerPeliculasPopulares,
  obtenerSeriesPopulares,
} from "../services/backendService";

// Crear el contexto coordinador
const MoviesContext = createContext();

// Provider del contexto coordinador
export const MoviesProvider = ({ children }) => {
  // LandingPage.
  const [mostrarLanding, setMostrarLanding] = useState(true);

  /*const ocultarLanding = () => setMostrarLanding(false);*/

  // Carrito de Alquiler.
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  // Coordinación (UI) - 4 apartados del FilterModal
  const [tipoContenido, setTipoContenido] = useState("inicio"); // 'inicio', 'peliculas', 'series'
  const [seccionActiva, setSeccionActiva] = useState("locales"); // 'locales', 'tmdb'
  const [filtroGenero, setFiltroGenero] = useState("todos"); // Géneros del Modal
  const [filtroProductora, setFiltroProductora] = useState("todas"); // Productoras del Modal
  const [mostrarModal, setMostrarModal] = useState(false);
  const [resultadosLocales, setResultadosLocales] = useState(null);

  // Solo coordinación de UI
  const cambiarSeccion = (nuevaSeccion) => {
    if (["inicio", "peliculas", "series"].includes(nuevaSeccion)) {
      setTipoContenido(nuevaSeccion);
    } else if (["locales", "tmdb"].includes(nuevaSeccion)) {
      setSeccionActiva(nuevaSeccion);
    } else {
      setSeccionActiva(nuevaSeccion);
    }
  };

  // Estado para las películas vistas (LandingPage)
  const [obtenerPeliculasVista, setObtenerPeliculasVista] = useState([]);
  /*
    // Cerrar Modal después de aplicar el filtro (Recomendado por AI - Mejor Dinamismo).
    setMostrarModal(false);
  */
  const alternarModal = () => {
    setMostrarModal(!mostrarModal);
  };

  const [tmdb, setTmdb] = useState({ resultadosBusqueda: [], cargando: false });

  // Función para aplicar filtros - NO es LÓGICA.
  const getArray = (data) => Array.isArray(data) ? data : (data && Array.isArray(data.results) ? data.results : []);
  const aplicarFiltros = async () => {
    try {
      if (seccionActiva === "locales") {
        // Filtros para películas locales
        let params = {};
        if (filtroGenero && filtroGenero !== "todos")
          params.genero = filtroGenero;
        if (filtroProductora && filtroProductora !== "todas")
          params.productora = filtroProductora;
        const res = await listarPeliculasLocales(params);
        console.log("[Filtro Locales] Respuesta:", res.data);
        setResultadosLocales(getArray(res.data));
      } else if (seccionActiva === "tmdb") {
        // Filtros para TMDb
        // Por Genero.
        if (filtroGenero && filtroGenero !== "todos") {
          const res = await obtenerPeliculasPorGenero(filtroGenero);
          console.log("[Filtro TMDb - Género] Respuesta:", res.data);
          setTmdb({ resultadosBusqueda: getArray(res.data), cargando: false });

          // Por Productora.
        } else if (filtroProductora && filtroProductora !== "todas") {
          const res = await obtenerPeliculasPorProductora(filtroProductora);
          console.log("[Filtro TMDb - Productora] Respuesta:", res.data);
          setTmdb({ resultadosBusqueda: getArray(res.data), cargando: false });

          // Populares.
        } else if (tipoContenido === "peliculas") {
          const res = await obtenerPeliculasPopulares();
          console.log("[TMDb - Películas Populares] Respuesta:", res.data);
          setTmdb({ resultadosBusqueda: getArray(res.data), cargando: false });

          // Series Populares.
        } else if (tipoContenido === "series") {
          const res = await obtenerSeriesPopulares();
          console.log("[TMDb - Series Populares] Respuesta:", res.data);
          setTmdb({ resultadosBusqueda: getArray(res.data), cargando: false });

          // Buscar Películas.
        } else if (tipoContenido === "inicio") {
          const res = await buscarPeliculas();
          console.log("[TMDb - Inicio Buscar Peliculas] Respuesta:", res.data);
          setTmdb({ resultadosBusqueda: getArray(res.data), cargando: false });

          // Si no hay filtro ni tipo, traer películas populares por defecto
        } else {
          const res = await obtenerPeliculasPopulares();
          console.log("[TMDb - Default Populares] Respuesta:", res.data);
          setTmdb({ resultadosBusqueda: getArray(res.data), cargando: false });
        }
      }
    } catch (error) {
      setResultadosLocales([]);
      setTmdb({ resultadosBusqueda: [], cargando: false });
      console.error("Error al aplicar filtros:", error);
    }
  };

  // Función de Coordinación para limpiar el Filtro.
  const limpiarFiltros = () => {
    setTipoContenido("inicio");
    setSeccionActiva("locales");
    setFiltroGenero("todos");
    setFiltroProductora("todas");
  };

  // Funcion Busqueda.
  const realizarBusqueda = async (termino) => {
    try {
      if (seccionActiva === "locales") {
        // Busqueda en el Backend - NO es LÓGICA.
        const res = await buscarPeliculasLocales(termino);
        setResultadosLocales(getArray(res.data));
      } else if (seccionActiva === "tmdb") {
        const res = await buscarPeliculas(termino);
        setTmdb({ resultadosBusqueda: getArray(res.data), cargando: false });
      }
    } catch (error) {
      setResultadosLocales([]);
      setTmdb({ resultadosBusqueda: [], cargando: false });
      console.error("Error al realizar la búsqueda:", error);
      throw error;
    }
  };

  // Valor del Contexto para la Coordinación - "NO DUPLICAR FUNCIONES".
  const value = {
    // Estados de coordinación de los 4 apartados.
    mostrarLanding,
    mostrarCarrito,
    tipoContenido,
    seccionActiva,
    filtroGenero,
    filtroProductora,
    mostrarModal,
    resultadosLocales,
    tmdb,
    obtenerPeliculasVista,
    // Funciones de coordinación.
    ocultarLanding: () => setMostrarLanding(false),
    setMostrarLanding,
    setMostrarCarrito,
    setTipoContenido,
    setSeccionActiva,
    setFiltroGenero,
    setFiltroProductora,
    cambiarSeccion,
    limpiarFiltros,
    alternarModal,
    setResultadosLocales,
    setTmdb,
    setObtenerPeliculasVista,
    aplicarFiltros,
    realizarBusqueda
  };
  return (
    <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>
  );
};

// Hook personalizado para usar el contexto
export const useMovies = () => {
  const context = useContext(MoviesContext);
  if (!context) {
    throw new Error("useMovies debe ser usado dentro de MoviesProvider");
  }
  return context;
};
