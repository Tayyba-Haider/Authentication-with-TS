import { DataTypes, Model } from "sequelize";
import {sequelize} from '../config/db';
import {Role} from './role'

export class User extends Model{
    declare id : number;
    declare username : string;
    declare email : string;
    declare password: string;

    declare Role?: Role;
}

User.init(
    {
        id:{type:DataTypes.INTEGER,autoIncrement:true,primaryKey:true},
        username:{type:DataTypes.STRING,unique:true,allowNull:false},
        email:{type:DataTypes.STRING,unique:true,allowNull:false},
        password:{type:DataTypes.STRING,unique:true,allowNull:false}
    },
    {sequelize, modelName:'User'}

);

// User.belongsTo(Role, {foreignKey: 'roleId'});
// Role.hasMany(User, {foreignKey: 'roleId'});