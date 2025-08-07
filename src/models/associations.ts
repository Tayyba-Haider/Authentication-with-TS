import {User} from './user';
import { Role } from './role';

export const setAssociations= ()=>{
    User.belongsTo(Role, {foreignKey: 'roleId'});
    Role.hasMany(User, {foreignKey: 'roleId'});
}