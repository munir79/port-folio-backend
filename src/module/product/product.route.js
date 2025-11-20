import express from 'express';
import { imageUploadMiddelware } from '../../middleware/uploadMiddleware.js';
import { ProductControllers } from './product.controllers.js';


const router=express.Router();

router.post('/create-category',imageUploadMiddelware.single('productIcon'),ProductControllers.createProductController );
router.get('/get-all-category',ProductControllers.getAllProductsController);
router.get('/get-single-category1/:id',ProductControllers.getSingleProductController);
router.get('/get-single-category/:id',ProductControllers.getSingleProductController1);   //just all category no subcategory
router.get('/get-category-by-offer-type/:offerType', ProductControllers.getProductsByOfferTypeController); // New route

router.put('/update-category/:id',imageUploadMiddelware.single('productIcon'),ProductControllers.updateProductController);
router.delete('/delete-category/:id',ProductControllers.deleteProductController);

export const ProductRouter=router;