import express from 'express';
import { imageUploadMiddelware } from '../../middleware/uploadMiddleware.js';
import { TechServiceControllers } from './tecService.controllers.js';

const router=express.Router();

router.post('/create-tech-service',imageUploadMiddelware.single('logo'),TechServiceControllers.createTechServiceController);

router.get('/get-tech-service',TechServiceControllers.getAllTechServiceControllers);
router.put('/update-tech-service/:id',imageUploadMiddelware.single('logo'),TechServiceControllers.updateTechServiceController);
router.delete('/delete-tech-service/:id',TechServiceControllers.deleteTechServiceControllers);

export const TechServiceRouter=router;


