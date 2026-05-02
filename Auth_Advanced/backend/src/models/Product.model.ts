import mongoose from "mongoose";

interface Iproduct {
  name:string,
  ProductImg:string[]
}



const ProductSchema = new mongoose.Schema<Iproduct>({
   name:{
    type:String,
    required:true,
    trim:true
   },
   ProductImg:[{
    type:String,
    required:true
   }]
})

export const product = mongoose.models.product || mongoose.model<Iproduct>('product', ProductSchema)