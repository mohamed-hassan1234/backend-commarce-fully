import mongoose from "mongoose";

const clothingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  size: { type: String, required: true },
  color: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
});

const Clothing = mongoose.model("Clothing", clothingSchema);

export default Clothing;
