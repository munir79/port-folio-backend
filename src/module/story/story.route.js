import express from 'express';
import { imageUploadMiddelware } from '../../middleware/uploadMiddleware.js';
import { OurStoryControllers } from './story.controllers.js';

const router = express.Router();

router.post(
  '/create-our-story',
  imageUploadMiddelware.single('storyImage'),
  OurStoryControllers.createOurStoryController
);

router.get('/get-our-stories', OurStoryControllers.getAllOurStoryControllers);

router.get('/get-single-story/:id', OurStoryControllers.getSingleOurStoryController);

router.put(
  '/update-our-story/:id',
  imageUploadMiddelware.single('storyImage'),
  OurStoryControllers.updateOurStoryController
);

router.delete('/delete-our-story/:id', OurStoryControllers.deleteOurStoryControllers);

export const OurStoryRouter = router;