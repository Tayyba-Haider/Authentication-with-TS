import {FileModel} from '../models/file';

export class FileService {
  async create(metadata: {
    filename: string;
    mimeType: string;
    size: number;
    data: Buffer;
    userId: number;
  }) {
    const file = await FileModel.create({
      filename: metadata.filename,
      mimeType: metadata.mimeType,
      size: metadata.size,
      data: metadata.data,
      userId: metadata.userId,
    });
    return file;
  }

  async userUploadList(userId: number) {
    return FileModel.findAll({
      where: { userId },
      attributes: ['id', 'filename', 'mimeType', 'size', 'createdAt'],
      order: [['createdAt', 'DESC']],
    });
  }

  async getById(id: number) {
    return FileModel.findByPk(id);
  }

  async deleteById(id: number) {
    const file = await this.getById(id);
    if (!file) return false;
    await file.destroy();
    return true;
  }
}
