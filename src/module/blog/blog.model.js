import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    blogTittle:{type:String},
    shortDescription: { type: String },
    details:{type:String},
    Image: { type: String, required: true },
    tags:{type:String},
    
  },
  { timestamps: true }
);

export const Blog = mongoose.model("Blog", BlogSchema);
