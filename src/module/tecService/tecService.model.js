import mongoose from 'mongoose';

const techServiceSchema = new mongoose.Schema(
  {
    tittle: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const TechService = mongoose.model('TechService', techServiceSchema);
