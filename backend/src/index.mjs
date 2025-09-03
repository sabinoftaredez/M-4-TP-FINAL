import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// RUTA Absoluta.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

import mongoose from "mongoose";
import app from "./app.mjs";

    const PORT = process.env.PORT || 10000;
    console.log("MONGODB_URI en runtime:", process.env.MONGODB_URI);
    const MONGODB_URI = process.env.MONGODB_URI;
// Conexión a la Base de Datos
mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Conexión a MongoDB exitosa'))
    .catch(err => console.error('Error al conectar a MongoDB:', err));
// Inicializar el Servidor
    app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});