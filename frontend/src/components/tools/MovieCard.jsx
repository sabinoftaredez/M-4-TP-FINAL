import React from "react";
import { AgregarAlquilerBoton } from "../buttons/buttons";
import { useWatchlistContext } from "../../context/WatchlistContext";
import { useTheme } from "../../context/ThemeContext";

const MovieCard = ({ pelicula, miniatura = false }) => {
  const { agregarAlCarrito } = useWatchlistContext();
  const { oscuro } = useTheme();

  return (
    <div
      className={
        oscuro
          ? miniatura
            ? "bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 rounded-lg shadow-lg p-2 flex flex-col items-center w-28 border-2 border-transparent hover:border-blue-900 transition-all hover:shadow-xl"
            : "bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 rounded-lg shadow-lg p-4 flex flex-col items-center w-64 border-2 border-transparent hover:border-blue-900 transition-all hover:shadow-xl"
          : miniatura
          ? "bg-gradient-to-br from-sky-300 via-sky-400 to-blue-500 rounded-lg shadow-lg p-2 flex flex-col items-center w-28 border-2 border-transparent hover:border-yellow-400 transition-all hover:shadow-xl"
          : "bg-gradient-to-br from-sky-300 via-sky-400 to-blue-500 rounded-lg shadow-lg p-4 flex flex-col items-center w-64 border-2 border-transparent hover:border-yellow-400 transition-all hover:shadow-xl"
      }
    >
      <img
        src={pelicula.poster}
        alt={pelicula.title}
        className={
          miniatura
            ? "w-16 h-24 object-cover rounded mb-2"
            : "w-40 h-60 object-cover rounded mb-4"
        }
      />
      <h3
        className={`text-center ${
          miniatura ? "text-base" : "text-xl"
        } font-bold mb-2 ${oscuro ? "text-blue-900" : "text-white"}`}
      >
        {pelicula.title}
      </h3>
      {!miniatura && (
        <div>
          <AgregarAlquilerBoton
            onClick={() => {
              const price = Number(pelicula.price || pelicula.precio || 0);
              const objectId = pelicula.ObjectId || pelicula._id || pelicula.id;
              console.log("ID de la película:", objectId);
              if (!objectId) {
                alert("Error: La película no tiene un ID válido.");
                return;
              }
              console.log({
                ObjectId: objectId,
                title: pelicula.title,
                poster: pelicula.poster,
                price: price,
              });
              agregarAlCarrito({
                ObjectId: objectId,
                title: pelicula.title,
                poster: pelicula.poster,
                price: price,
              });
            }}
          />
        </div>
      )}
    </div>
  );
};

export default MovieCard;
