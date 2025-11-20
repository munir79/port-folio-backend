import mongoose from 'mongoose';

const HeroSchema = new mongoose.Schema(
  {
    tittle: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      
    },
  },
  { timestamps: true }
);

export const Hero = mongoose.model('Hero', HeroSchema);
