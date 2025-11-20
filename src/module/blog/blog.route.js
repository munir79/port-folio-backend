import express from 'express';
import { imageUploadMiddelware } from '../../middleware/uploadMiddleware.js';
import { BlogControllers } from './blog.controllers.js';


const router = express.Router();

router.post(
  '/create-blog',
  imageUploadMiddelware.single('Image'),
  BlogControllers.createBlogController
);

router.get('/get-blogs', BlogControllers.getAllBlogControllers);

router.get('/get-single-blog/:id', BlogControllers.getSingleBlogController);

router.put(
  '/update-blog/:id',
  imageUploadMiddelware.single('Image'),
  BlogControllers.updateBlogController
);

router.delete('/delete-blog/:id', BlogControllers.deleteBlogControllers);

export const BlogRouter = router;