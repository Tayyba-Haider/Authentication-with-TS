import {User} from './user';
import { Role } from './role';
import { FileModel } from './file';

export const setAssociations= ()=>{
    User.belongsTo(Role, {foreignKey: 'roleId'});
    Role.hasMany(User, {foreignKey: 'roleId'});
    FileModel.belongsTo(User, { foreignKey: 'userId' });
    User.hasMany(FileModel, { foreignKey: 'userId' });
}