import mongoose from "mongoose";

const ProductInformationSchema=new mongoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true

    },
    productInformationLogo: { type: String },
    productInformationTitle: { type: String },
    productInformationShortDescription: { type: String },
    productInformationDescription: { type: String },
    productInformationFeature: [{ type: String }],

}
,{
    timestamps:true
})

export const ProductInformation=mongoose.model("ProductInformation",ProductInformationSchema)