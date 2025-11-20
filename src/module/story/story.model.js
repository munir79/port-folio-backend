import mongoose from "mongoose";

const OurStorySchema = new mongoose.Schema(
  {
    storyTitle:{type:String},
    storyDes: { type: String, required: true },
    storyYear: { type: String, required: true },
    storyImage: { type: String },
  },
  { timestamps: true }
);

export const OurStory = mongoose.model("OurStory", OurStorySchema);
