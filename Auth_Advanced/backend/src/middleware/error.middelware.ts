



import multer from "multer";
import { Request, Response, NextFunction } from "express";


export async function errorHandler(error: unknown, req: Request, res: Response) {
    if (error instanceof multer.MulterError) {
        if (error.code === "LIMIT_FILE_COUNT") {
            return res.status(400).json({ error: "The file sizr should not excet more than 20MB" })
        }
        if (error.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({ error: "The file should be 5" })
        }

        else {
            return res.status(400).json({ error: error.message })
        }
    }

    return res.status(500).json({ error: "Internal server error" })
}