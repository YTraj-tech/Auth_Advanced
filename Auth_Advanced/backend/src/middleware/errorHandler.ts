import { Response, Request, NextFunction } from "express";
import multer from "multer";


export async function errorHandler(error: unknown, req: Request, res: Response, next: NextFunction) {

    if (error instanceof multer.MulterError) {
        if (error.code === "LIMIT_FILE_COUNT") {
            res.status(400).json({ error: "Only add 3 files here" })
        }
        if (error.code === "LIMIT_FILE_SIZE") {
            res.status(400).json({ error: "Only upload the file size less than 10MB" })
        }

        return res.status(400).json({ error: error.message })

    }

    return res.status(500).json({ error: "Internal server error" })
}