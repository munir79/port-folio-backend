import { ProductInformation } from "./productInformation.model.js"


//1. create productinfo 
const createProductInfoIntoDb=async(payLoad)=>{
    const result=await ProductInformation.create(payLoad);
    return result;

}

//2. get productinfo from db 

const getProductInfoFromDb=async(id)=>{
    const result=await ProductInformation.findById(id).populate("productId");
    return result;
}

// 3. update product info in db 
const updateProductInfoinDb=async(id,payLoad)=>{
    const result=await ProductInformation.findByIdAndUpdate(id,payLoad,{
        new:true,
        runValidators:true
    })
    return result;
}


// 4. delete product info from db 

const deleteProductInfoFromDb=async(id)=>{
    const result=await ProductInformation.findByIdAndDelete(id);
    return result;
}

export const ProductInformationService={createProductInfoIntoDb,getProductInfoFromDb,updateProductInfoinDb,deleteProductInfoFromDb}