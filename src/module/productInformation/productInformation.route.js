import express from 'express';
import { imageUploadMiddelware } from '../../middleware/uploadMiddleware.js';
import { ProductInfoControllers } from './productInformation.controllers.js';

const router = express.Router();

router.post(
  '/create-subcategory/:productId',
  imageUploadMiddelware.single('productInformationLogo'),
  ProductInfoControllers.addProductInfoControllers
);
router.get('/get-single-subcategory/:id', ProductInfoControllers.getSingleProductInfo);
router.put(
  '/update-subcategory/:id',
  imageUploadMiddelware.single('productInformationLogo'),
  ProductInfoControllers.updateProductInfoController
);
router.delete('/delete-subcategory/:id', ProductInfoControllers.deleteProductInfoController);

export const ProductInfoRouter = router;
