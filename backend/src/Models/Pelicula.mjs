import Mongoose from "mongoose";

const peliculaSchema = new Mongoose.Schema({
    title: { type: String, required: true },
    poster: { type: String, required: true },
    price: { type: Number, required: true }
});

export default Mongoose.model("Pelicula", peliculaSchema, "peliculasLocal");