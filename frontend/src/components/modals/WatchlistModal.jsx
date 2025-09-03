import React from "react";
import MovieCard from "../tools/MovieCard";
import {
  CerrarLista,
  RemoverAlquilerBoton,
  BorrarTodosAlquileresBoton,
} from "../buttons/buttons";
import { useWatchlistContext } from "../../context/WatchlistContext";
import { useTheme } from "../../context/ThemeContext";

const WatchlistModal = ({ onClose }) => {
  const { items, total, eliminarDelCarrito, vaciarCarrito, cargando, error } =
    useWatchlistContext();
  console.log("items en modal:", items);
  const { oscuro } = useTheme();

  // Agrupar por ObjectId y sumar cantidad
  const agrupadas = items.reduce((acc, item) => {
    const found = acc.find((i) => i.ObjectId === item.ObjectId);
    if (found) {
      found.cantidad += item.cantidad || 1;
    } else {
      acc.push({ ...item });
    }
    return acc;
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
      <div
        className={
          oscuro
            ? "bg-gradient-to-br from-blue-900 via-slate-800 to-blue-900 text-gray-200 p-6 rounded-lg shadow-2xl w-11/12 max-w-2xl border border-blue-600/50"
            : "bg-gradient-to-br from-gray-800 via-sky-900 to-gray-800 text-white p-6 rounded-lg shadow-2xl w-11/12 max-w-2xl border border-sky-700/50"
        }
      >
        <h2 className="text-2xl font-bold mb-4 text-white">
          Carrito de Alquiler
        </h2>
        <div className="overflow-y-auto flex-1 mb-4 max-h-96">
          {cargando ? (
            <p className="text-center text-blue-400">Cargando...</p>
          ) : error ? (
            <p className="text-center text-red-400">{error}</p>
          ) : agrupadas.length > 0 ? (
            <ul className="space-y-4">
              {agrupadas.map((pelicula) => (
                <li
                  key={pelicula.ObjectId}
                  className={
                    oscuro
                      ? "flex items-center gap-4 p-4 bg-gradient-to-r from-slate-700 to-blue-800 rounded-lg border border-blue-600/30"
                      : "flex items-center gap-4 p-4 bg-gradient-to-r from-gray-700 to-sky-800 rounded-lg border border-sky-600/30"
                  }
                >
                  <MovieCard pelicula={pelicula} miniatura />
                  <span className="ml-2 font-bold text-yellow-300">
                    x{pelicula.cantidad}
                  </span>
                  <RemoverAlquilerBoton
                    onClick={() => eliminarDelCarrito(pelicula.ObjectId)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className={oscuro ? "text-gray-400" : "text-gray-400"}>
              No tienes Alquileres.
            </p>
          )}
        </div>
        {items.length > 0 && (
          <div
            className={
              oscuro
                ? "bg-gradient-to-r from-blue-800 to-yellow-600 p-4 rounded-lg mb-4 border border-yellow-500/50"
                : "bg-gradient-to-r from-sky-400 to-yellow-400 p-4 rounded-lg mb-4 border border-yellow-400/50"
            }
          >
            <div className="flex justify-between text-lg font-bold">
              <span className="text-white">
                Total ({items.length} películas):
              </span>
              <span className={oscuro ? "text-yellow-200" : "text-yellow-100"}>
                ${total} ARS
              </span>
            </div>
          </div>
        )}
        <div className="flex gap-4 mt-2">
          <BorrarTodosAlquileresBoton onClick={vaciarCarrito} />
          <CerrarLista onClick={onClose} />
        </div>
      </div>
    </div>
  );
};

export default WatchlistModal;
