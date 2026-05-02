import { Multer } from "multer";
import { Request, Response } from "express";
import { product } from "../models/Product.model";
import { UploadToCloudinary } from "../config/UploadToCloudinary";



export async function CreateProduct(req: Request, res: Response) {
    try {
        const { name } = req.body
        const ProductImg = req.files as Express.Multer.File[]

        if (ProductImg.length === 0 || !ProductImg) {
            res.status(400).json({ error: "Img is requied" })
        }


        const uploadArrayImg = await Promise.all(ProductImg.map((file) => (
            UploadToCloudinary(file.buffer)
        )))

        const CreateProduct = await product.create({
            name,
            ProductImg: uploadArrayImg
        })

        res.status(201).json({ data: CreateProduct, message: "Product Created Successfully" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" })
    }
}