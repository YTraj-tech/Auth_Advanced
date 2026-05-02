import express, { Request, Response } from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/connectDB";
import cookieParser from "cookie-parser";
import productRouter from "./routes/product.route";
import { errorHandler } from "./middleware/error.middelware";

dotenv.config();

const app = express();

app.use(cookieParser());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Server is running");
});

app.use(errorHandler)
app.use('/api', productRouter)

const startServer = async() => {
   try {
    await connectDB()
    const PORT = process.env.PORT || 3000

    app.listen(PORT,()=>{
      console.log(`server is running at port ${PORT}`)
    })
   } catch (error) {
     console.error("Failed to start server",error)
     process.exit(1)
   }
}

startServer();