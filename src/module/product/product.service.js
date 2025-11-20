import mongoose from 'mongoose';
import { Product } from './product.model.js';

// 1. Create Product
const createProductIntoDb = async (payload) => {
  const { productTitle, productIcon, shortDescription ,OfferType} = payload;
  const result = await Product.create({
    OfferType,
    productTitle,
    productIcon,
    shortDescription,
  });
  return result;
};


const getProductsFromDb = async () => {
  const result = await Product.aggregate([
    {
      $lookup: {
        from: 'productinformations', // MongoDB collection name
        localField: '_id',
        foreignField: 'productId',
        as: 'productInformations',
      },
    },
    {
      $addFields: {
        ProductInformationCount: { $size: '$productInformations' },
      },
    },
  ]);
  return result;
};

// 3. Get single product
// const getSingleProductFromDb = async (id) => {
//   const result = await Product.findById(id);
//   return result;
// };

const getSingleProductFromDb = async (id) => {
  const result = await Product.aggregate([
    {
      $match: { _id: new mongoose.Types.ObjectId(id) },
    },

    {
      $lookup: {
        from: 'productinformations',
        localField: '_id',
        foreignField: 'productId',
        as: 'productInformations',
      },
    },
    {
      $addFields: {
        productInformationCount: { $size: '$productInformations' },
      },
    },
  ]);

  return result;
};


const getSingleProductFromDb1=async(id)=>{
  const result=await Product.findById(id);
  return result
}

// 3. Get products by OfferType
const getProductsByOfferTypeFromDb = async (offerType) => {
  const result = await Product.aggregate([
    {
      $match: { OfferType: offerType },
    },
    {
      $lookup: {
        from: 'productinformations',
        localField: '_id',
        foreignField: 'productId',
        as: 'productInformations',
      },
    },
    {
      $addFields: {
        ProductInformationCount: { $size: '$productInformations' },
      },
    },
  ]);
  return result;
};

// 4. Update Product
const updateProductFromDb = async (id, payload) => {
  const result = await Product.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

// 5. Delete Product
const deleteProductFromDb = async (id) => {
  const result = await Product.findByIdAndDelete(id);
  return result;
};

export const ProductService1 = {
  createProductIntoDb,
  getProductsFromDb,
  getSingleProductFromDb,
  updateProductFromDb,
  deleteProductFromDb,
  getProductsByOfferTypeFromDb,
  getSingleProductFromDb1
};
