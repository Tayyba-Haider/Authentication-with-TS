import { Router } from 'express';
import { FileController } from '../controller/file';
import { uploadMemory } from '../middleware/uploadfile';
import { authenticate } from '../middleware/auth'; 

const router = Router();
const controller = new FileController();

router.post('/upload', authenticate, uploadMemory.single('file'), (req, res) =>
  controller.upload(req, res)
);

router.get('/my-files', authenticate, (req, res) => controller.listUserFiles(req, res));
router.get('/download/:id', authenticate, (req, res) => controller.download(req, res));
router.delete('/delete/:id', authenticate, (req, res) => controller.delete(req, res));

export default router;
