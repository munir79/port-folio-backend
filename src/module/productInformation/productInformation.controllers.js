// 1. add product information controllers

import { ProductInformationService } from './productInformation.service.js';

// add product
const addProductInfoControllers = async (req, res, next) => {
  try {
    const productId = req.params.productId;

    const {
      productInformationTitle,
      productInformationShortDescription,
      productInformationDescription,
      productInformationFeature,
    } = req.body;

    const productInformationLogo = req.file ? `/uploads/images/${req.file.filename}` : null;
    const result = await ProductInformationService.createProductInfoIntoDb({
      productId,
      productInformationTitle,
      productInformationShortDescription,
      productInformationDescription,
      productInformationFeature: productInformationFeature
        ? JSON.parse(productInformationFeature)
        : [],
      productInformationLogo,
    });
    res.status(201).json({
      success: true,
      message: ' product information added successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

//2. Get All Products

const getSingleProductInfo = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await ProductInformationService.getProductInfoFromDb(id);
    res.status(200).json({
      success: true,
      message: 'Products fetched successfully',
      
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// 3.Update Product Information (single logo)
const updateProductInfoController = async (req, res, next) => {
  try {
    const { id } = req.params;

    const payload = { ...req.body };
    if (req.file) {
      payload.productInformationLogo = `/uploads/images/${req.file.filename}`;
    }

    if (payload.productInformationFeature) {
      payload.productInformationFeature = JSON.parse(payload.productInformationFeature);
    }

    const result = await ProductInformationService.updateProductInfoinDb(id, payload);
    if (!result)
      return res.status(404).json({ success: false, message: 'Product information not found' });

    res.status(200).json({ success: true, message: 'Product information updated', data: result });
  } catch (err) {
    next(err);
  }
};

//4.Delte ProductInforControllers

const deleteProductInfoController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await ProductInformationService.deleteProductInfoFromDb(id);
    if (!result)
      return res.status(404).json({ success: false, message: 'Product information not found' });

    res.status(200).json({ success: true, message: 'Product information deleted', data: result });
  } catch (err) {
    next(err);
  }
};

export const ProductInfoControllers = {
  addProductInfoControllers,
  getSingleProductInfo,
  updateProductInfoController,
  deleteProductInfoController,
};
