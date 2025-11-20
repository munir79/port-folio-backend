import express from 'express';
import { imageUploadMiddelware } from '../../middleware/uploadMiddleware.js';
import { HeroControllers } from './hero.controllers.js';


const router = express.Router();

// Create or update hero
router.post(
  '/upsert-hero',
  imageUploadMiddelware.single('image'), // must match 'image' field in form-data
  HeroControllers.CreateOrUpdateHeroControllers
);

// Get hero data
router.get('/get-hero', HeroControllers.GetHeroDataControllers);

// Delete hero data
router.delete('/delete-hero-data', HeroControllers.DeleteHeroControllers);

export const HeroRouter = router;
