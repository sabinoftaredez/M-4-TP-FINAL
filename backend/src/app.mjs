import express from "express";
import peliculaLocalRoutes from "./Routes/peliculaLocalRoutes.mjs";
import tmdbRoutes from "./Routes/tmdbRoutes.mjs";
import usuarioRoutes from "./Routes/usuarioRoutes.mjs";
import perfilRoutes from "./Routes/perfilRoutes.mjs";
import watchlistRoutes from "./Routes/watchlistRoutes.mjs";
import carritoRoutes from "./Routes/carritoRoutes.mjs";

const app = express();
import cors from "cors";
app.use(cors({origin: 'http://localhost:5173', credentials: true}));
// Middleware Básicos.
app.use(express.json());
// Sincronización de Rutas
app.use("/api/peliculas", peliculaLocalRoutes);
app.use("/api/tmdb", tmdbRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/perfiles", perfilRoutes);
app.use("/api/watchlist", watchlistRoutes);
app.use("/api/carrito", carritoRoutes);

export default app;