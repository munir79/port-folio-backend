import express from 'express';
import { AuthController } from './auth.controller.js';

const router = express.Router();

router.post('/sign-up', AuthController.RegistarController);
router.post('/sign-in', AuthController.LogInControllers);

export const AuthRouter = router;
