import { DataTypes, Model } from 'sequelize';
import {sequelize} from '../config/db';

export class FileModel extends Model {
  declare id: number;
  declare filename: string;     
  declare mimeType: string;
  declare size: number;
  declare data: Buffer;     
  declare userId: number;
  declare createdAt: Date;
  declare updatedAt: Date;
}

FileModel.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    filename: { type: DataTypes.STRING, allowNull: false },
    mimeType: { type: DataTypes.STRING, allowNull: false },
    size: { type: DataTypes.INTEGER, allowNull: false },
    data: { type: DataTypes.BLOB('long'), allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    sequelize,
    modelName: 'File',
    timestamps: true,
  }
);



