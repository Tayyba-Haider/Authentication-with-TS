import {sequelize} from '../config/db';
import { User } from './user';
import { Role } from './role';
import { FileModel } from './file';
import { setAssociations } from './associations';

export const dbInitialization = async ()=>{
    setAssociations();
    await sequelize.sync({alter:true}); //syncing all the models we created using sequalize in db
    await Role.findOrCreate({where: {name:'admin'}});
    await Role.findOrCreate({where: {name:'user'}});
    await Role.findOrCreate({where: {name:'manager'}});
};
export {Role,User,FileModel as File};