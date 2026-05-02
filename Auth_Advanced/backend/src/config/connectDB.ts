import mongoose from "mongoose"


export async function connectDB() {
    try {
      const MONGO_URL = process.env.MONGO_URL! || null

      if (!MONGO_URL) {
        throw new Error("MONGODB URL is not defined")
      }
    
      await mongoose.connect(MONGO_URL)
     console.log("MONGODB connected")
    } catch (err) {
        console.log(err)
        process.exit(1)
    }
}