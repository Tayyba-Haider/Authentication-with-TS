import { DataType, DataTypes, Model } from "sequelize";
import {sequelize} from '../config/db';

export class Role extends Model{
    declare id : number;
    declare name : string;
}

Role.init(
    {
        id:{type: DataTypes.INTEGER,autoIncrement: true, primaryKey: true},
        name:{type: DataTypes.STRING,allowNull:false,unique:true}
    },
    {sequelize, modelName: 'Role'}
);