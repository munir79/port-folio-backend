import express from 'express';
import { imageUploadMiddelware } from '../../middleware/uploadMiddleware.js';
import { MissionVissionControllers } from './mission.controllers.js';

const router = express.Router();

router.post(
  '/create-mission-vission',
  imageUploadMiddelware.single('Image'),
  MissionVissionControllers.createMissionVissionController
);

router.get('/get-mission-vissions', MissionVissionControllers.getAllMissionVissionControllers);

router.get('/get-single-mission-vission/:id', MissionVissionControllers.getSingleMissionVissionController);

router.put(
  '/update-mission-vission/:id',
  imageUploadMiddelware.single('Image'),
  MissionVissionControllers.updateMissionVissionController
);

router.delete(
  '/delete-mission-vission/:id',
  MissionVissionControllers.deleteMissionVissionControllers
);

export const MissionVissionRouter = router;
