import mongoose from "mongoose";

const shoesSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  size: { type: String, required: true },
  color: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
});

const Shoes = mongoose.model("Shoes", shoesSchema);

export default Shoes;
