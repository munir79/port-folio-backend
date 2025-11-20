import express from 'express';
import { imageUploadMiddelware } from '../../middleware/uploadMiddleware.js';
import { ContactControllers } from './contact.controllers.js';

const router = express.Router();

// Main CRUD routes
router.post(
  '/create-contact',
  imageUploadMiddelware.single('contactImage'),
  ContactControllers.createContactController
);

router.get('/get-contacts', ContactControllers.getAllContactControllers);
router.get('/get-contact/:id', ContactControllers.getSingleContactController);
router.put(
  '/update-contact/:id',
  imageUploadMiddelware.single('contactImage'),
  ContactControllers.updateContactController
);
router.delete('/delete-contact/:id', ContactControllers.deleteContactControllers);

// Location management routes
router.post('/add-location/:id', ContactControllers.addLocationController);
router.delete('/remove-location/:id/:locationId', ContactControllers.removeLocationController);

// Social media management routes
router.post('/add-social-media/:id', ContactControllers.addSocialMediaController);
router.delete('/remove-social-media/:id/:socialMediaId', ContactControllers.removeSocialMediaController);

export const ContactRouter = router;