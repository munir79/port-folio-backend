import { AuthService } from './auth.service.js';

const RegistarController = async (req, res, next) => {
  try {
    const payLoad = req.body;
    console.log("registar",payLoad);
    const result = await AuthService.registarUser(payLoad);
    res.status(200).json({
      success: true,
      message: 'user Created Successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

//log in controllers

const LogInControllers = async (req, res, next) => {
  try {
    const payLoad = req.body;
    
    const result = await AuthService.LogInUser(payLoad);

    res.status(200).json({
      success: true,
      message: 'User Log in Successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const AuthController = { RegistarController, LogInControllers };
