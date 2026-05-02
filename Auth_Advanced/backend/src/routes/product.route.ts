import express from "express"
import { CreateProduct } from "../controllers/Product.Controller"
import { uploader } from "../middleware/multer"

const ProductRouter = express.Router()

ProductRouter.post('/createproduct',uploader.array('images',5),CreateProduct)

export default ProductRouter