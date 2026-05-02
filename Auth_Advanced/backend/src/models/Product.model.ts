import mongoose, { Schema, model, models } from "mongoose";

interface Iproduct {
    name: string,
    Img: string[]
}


const ProductSchema = new mongoose.Schema<Iproduct>({
    name: {
        type: String,
        required: true
    },
    Img: [{
        type: String,
        required: true
    }]
})


export const products = mongoose.models.products || mongoose.model("products", ProductSchema)