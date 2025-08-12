import multer, { FileFilterCallback } from 'multer';
import { Request } from 'express';
import path from 'path';

const allowedExt = new Set(['.png', '.pdf', '.doc', '.docx']);

const storage = multer.memoryStorage();

const fileFilter = (req: Request, file: Express.Multer.File, callb: FileFilterCallback) => {
  console.log("i got there");
  const ext = path.extname(file.originalname).toLowerCase();
  if (!allowedExt.has(ext)) {
    return callb(new Error('File type not allowed. Only allowed: png, pdf, doc, docx'));
  }
  callb(null, true);
};

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const uploadMemory = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE },
});
