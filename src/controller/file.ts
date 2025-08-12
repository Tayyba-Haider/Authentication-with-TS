import { Request, Response } from 'express';
import { FileService } from '../services/file';

const fileService = new FileService();

export class FileController {
  async upload(req: Request, res: Response) {
    try {
      const uploaded = req.file; 
      console.log("check"+uploaded);
      if (!uploaded) return res.status(400).json({ msg: 'No file uploaded' });
      if (!req.user || !req.user.id) return res.status(401).json({ msg: 'Unauthorized' });

      const created = await fileService.create({
        filename: uploaded.originalname,
        mimeType: uploaded.mimetype,
        size: uploaded.size,
        data: uploaded.buffer,
        userId: Number(req.user.id),
      });

      return res.status(201).json({
        msg: 'File uploaded',
        file: {
          id: created.id,
          filename: created.filename,
          mimeType: created.mimeType,
          size: created.size,
          createdAt: created.createdAt,
        },
      });
    } catch (err: any) {
      console.error('Upload error:', err);
      return res.status(500).json({ msg: 'Upload failed', error: err.message || err });
    }
  }

  async listUserFiles(req: Request, res: Response) {
    try {
      if (!req.user || !req.user.id) return res.status(401).json({ msg: 'Unauthorized' });
      const files = await fileService.userUploadList(Number(req.user.id));
      return res.json({ files });
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ msg: 'Cannot fetch files' });
    }
  }

  async download(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      console.log("id is "+id);
      if (Number.isNaN(id)) return res.status(400).json({ msg: 'Invalid file id' });

      const file = await fileService.getById(id);
      if (!file) return res.status(404).json({ msg: 'File not found' });

      // owner only (or allow admin )
      if (!req.user || (file.userId !== Number(req.user.id) && req.user.role !== 'admin')) {
        return res.status(403).json({ msg: 'Forbidden' });
      }

      const buffer: Buffer = file.get('data') as Buffer;
      res.setHeader('Content-Disposition', `attachment; filename="${file.filename}"`);
      res.setHeader('Content-Type', file.mimeType);
      return res.send(buffer);
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ msg: 'Download failed' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) return res.status(400).json({ msg: 'Invalid file id' });

      const file = await fileService.getById(id);
      if (!file) return res.status(404).json({ msg: 'File not found' });

      if (!req.user || (file.userId !== Number(req.user.id) && req.user.role !== 'admin')) {
        return res.status(403).json({ msg: 'Forbidden' });
      }

      const ok = await fileService.deleteById(id);
      return res.json({ deleted: ok });
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ msg: 'Delete failed' });
    }
  }
}
