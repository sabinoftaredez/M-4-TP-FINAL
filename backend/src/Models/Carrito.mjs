import mongoose from "mongoose";

const carritoSchema = new mongoose.Schema({
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true, unique: true },
    items: [
        {
                ObjectId: { type: String, required: true, unique: true },
                title: { type: String, required: true },
                poster: { type: String, required: true },
                price: { type: Number, required: true },
                cantidad: { type: Number, required: true, default: 1 }
        }
    ],
    total: { type: Number, default: 0 },
    fechaCreacion: { type: Date, default: Date.now },
    estado: { type: String, enum: ["activo", "completado"], default: "activo" }
});

export default mongoose.model("Carrito", carritoSchema, "carritos");

