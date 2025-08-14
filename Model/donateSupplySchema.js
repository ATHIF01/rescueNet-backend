// File: Model/donateSupplySchema.js

const mongoose = require("mongoose");

const donateSuppliesSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  date: { type: Date, required: true },
  deliveryMethod: { type: String, default: "" },
  categories: {
    food: { type: Boolean, default: false },
    clothing: { type: Boolean, default: false },
    medical: { type: Boolean, default: false },
    shelter: { type: Boolean, default: false },
    water: { type: Boolean, default: false },
    other: { type: Boolean, default: false }
  },
  quantities: {
    food: { type: String, default: "" },
    clothing: { type: String, default: "" },
    medical: { type: String, default: "" },
    shelter: { type: String, default: "" },
    water: { type: String, default: "" },
    other: { type: String, default: "" }
  },
  otherDescription: { type: String, default: "" },
  estimatedValue: { type: Number, default: 0 },
  image: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.models.SupplyDonation || mongoose.model("SupplyDonation", donateSuppliesSchema);
