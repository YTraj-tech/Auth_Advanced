import cloudinary from "./CloudinaryConfig";


export async function UploadToCloudinary(buffer:Buffer) {
  return await new Promise((resolve,reject)=>{
      const stream = cloudinary.uploader.upload_stream(
        {folder:"products"},
         (error,result)=>{
            if(error) reject(error)
                resolve(result)
         }
      )
      stream.end(buffer)
  })
}