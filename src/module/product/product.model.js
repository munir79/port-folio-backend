import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    OfferType:{type:String,
    // enum: ["products", "solutions", "srrvice"], 
    },
    productTitle: { type: String, required: true },
    productIcon: { type: String, required: true },
    shortDescription: { type: String },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", ProductSchema);
