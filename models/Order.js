// models/Order.js
import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  userEmail: {
    type: String,
    required: true
  },
  items: [
    {
      _id: String, // productId
      title: String, // ✅ added
      coverImage: String, // ✅ added
      name: String,
      price: Number,
      quantity: Number,
      image: String,
      brand: String,
      description: String,
      size: String,
      color: String
    }
  ],
  totalPrice: {
    type: Number,
    required: true
  },
  deliveryOption: {
    type: String,
    enum: ['pickup', 'delivery'],
    default: 'pickup'
  },
  deliveryFee: {
    type: Number,
    default: 0
  },
  customerInfo: {
    name: {
      type: String,
      required: true
    },
    whatsapp: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    address: String,
    note: String
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  orderDate: {
    type: Date,
    default: Date.now
  },
  notificationLinks: {
    customer: String,
    admin: String,
    generatedAt: Date
  }
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
  