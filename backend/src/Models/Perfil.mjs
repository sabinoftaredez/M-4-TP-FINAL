import mongoose from "mongoose";

const perfilSchema = new mongoose.Schema({
    nombre: { type: String, required: true, unique: true },
    tipo: { type: String, enum: ["adulto", "nino"], required: true },
    usuario: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Usuario",
            required: true,
    },
    fechaEn: { type: Date, default: Date.now },
});

export default mongoose.model("Perfil", perfilSchema, "perfiles");