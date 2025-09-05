import mongoose from "mongoose";

const sendSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    whatsappNumber: {
      type: String,
      required: true,
      trim: true,
    },
    anyAdvice: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true } // ✅ this will auto-add createdAt & updatedAt
);

const Send = mongoose.model("Send", sendSchema);

export default Send;
