import mongoose from "mongoose";

const furnitureSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  material: { type: String, required: true },
  color: { type: String, required: true },
  dimensions: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
});

const Furniture = mongoose.model("Furniture", furnitureSchema);

export default Furniture;
