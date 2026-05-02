import express from "express";
import { CreateProduct } from "../controllers/product.controller";
import { uploded } from "../middleware/multer";

const productRouter = express.Router()

productRouter.post('/product/createProduct', uploded.array('images', 5),CreateProduct)

export default productRouter