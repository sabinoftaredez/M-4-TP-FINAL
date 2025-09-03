import mongoose from "mongoose";

const watchlistSchema = new mongoose.Schema({
    perfil: { type: mongoose.Schema.Types.ObjectId, ref: "Perfil", required: true },
    peliculaId: { type: String, required: true }, // ID de TMDb o de tu catálogo local
    fechaAgregado: { type: Date, default: Date.now }
});

export default mongoose.model("Watchlist", watchlistSchema, "watchlists");