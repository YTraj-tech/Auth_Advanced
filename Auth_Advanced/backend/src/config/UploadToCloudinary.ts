import cloudinary from "./cloudinaryConfig"

export async function UploadToCloudinary(buffer: Buffer) {
    return await new Promise((resolve, reject) => {
        const Stream = cloudinary.uploader.upload_stream({
            folder: "Products",
        },
            (error, result) => {
                if (error) reject(error)
                resolve(result)
            }
        )
        Stream.end(buffer)
    })
}