import mongoose from "mongoose";

const MissionVissionSchema = new mongoose.Schema(
  {
    header:{type:String},
    Des: { type: String, required: true },
    // storyYear: { type: String, required: true },
    Image: { type: String },
  },
  { timestamps: true }
);

export const MissionVission = mongoose.model("MissionVission", MissionVissionSchema);
