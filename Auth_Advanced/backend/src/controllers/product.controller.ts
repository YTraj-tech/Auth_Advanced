import { Response, Request } from "express";
import { UploadToCloudinary } from "../config/UploadToCloudinary";
import { products } from "../models/Product.model";



export async function CreateProduct(req: Request, res: Response) {
    try {
        const files = req.files as Express.Multer.File[]
        if (!files || files.length === 0) {
            res.status(400).json("files are required")
        }
        const UplaodProductImgTOCloudinary = await Promise.all(files.map(((file)=>(UploadToCloudinary(file.buffer)))))

        const CreateProduct = await products.create({
            name,
            Img:UploadToCloudinary
        })
    } catch (error) {
        console.log(error)
    }
}