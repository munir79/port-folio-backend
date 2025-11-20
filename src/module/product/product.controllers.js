


import { ProductService1 } from "./product.service.js";

// Create Product Controller
const createProductController = async (req, res, next) => {
  try {
    const { productTitle, shortDescription,OfferType } = req.body;
    const productIcon = req.file ? `/uploads/images/${req.file.filename}` : null;

    const result = await ProductService1.createProductIntoDb({
      OfferType,
      productTitle,
      shortDescription,
      productIcon,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// get offer type 

// Get Products by OfferType Controller
const getProductsByOfferTypeController = async (req, res, next) => {
  try {
    const { offerType } = req.params;
    
    if (!offerType) {
      return res.status(400).json({
        success: false,
        message: "OfferType is required",
      });
    }

    const result = await ProductService1.getProductsByOfferTypeFromDb(offerType);

    res.status(200).json({
      success: true,
      message: `Products with OfferType '${offerType}' fetched successfully`,
      total: result.length,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get All Products Controller
const getAllProductsController = async (req, res, next) => {
  try {
    const result = await ProductService1.getProductsFromDb();
    res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      total: result.length,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get Single Product Controller
const getSingleProductController = async (req, res, next) => {
  try {
    const { id } = req.params;
      const result = await ProductService1.getSingleProductFromDb(id  );
    if (!result) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: result,
    });
  } catch (err) {
    next(err);
  }
};
const getSingleProductController1 = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await ProductService1.getSingleProductFromDb1(id);
    if (!result) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Update Product Controller
const updateProductController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { productTitle, shortDescription } = req.body;
    const productIcon = req.file ? `/uploads/images/${req.file.filename}` : undefined;

    const payload = { productTitle, shortDescription };
    if (productIcon) payload.productIcon = productIcon;

    const result = await ProductService1.updateProductFromDb(id, payload);
    if (!result) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Delete Product Controller
const deleteProductController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await ProductService1.deleteProductFromDb(id);
    if (!result) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, message: "Product deleted successfully", data: result });
  } catch (err) {
    next(err);
  }
};

export const ProductControllers = {
  createProductController,
  getAllProductsController,
  getSingleProductController,
  updateProductController,
  deleteProductController,
  getProductsByOfferTypeController,
  getSingleProductController1
};
