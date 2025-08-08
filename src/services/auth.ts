import { User } from "../models";
import { Role } from "../models";
import { hashedPass,comparePass } from "../utils/password";
import { generateToken } from "../utils/token";

export class AuthService{
    async register(userName:string,email:string,password:string,roleName:string){
        const role = await Role.findOne({where:{name:roleName}});
        const hash = await hashedPass(password);
        const user = await User.create({username:userName,email:email,password:hash,roleId:role!.id});
        return user;
    }

    async login(email:string,password:string){
        const user = await User.findOne({where:{email}, include:Role});
        if (!user) throw new Error('Invalid Credentials');

        const passMatch= await comparePass(password,user.password);
        if (!passMatch) throw new Error('Invalid Password');

        console.log("name"+user.Role!.name, user.id)

        const token= generateToken({id: user.id, role: user.Role!.name});
        console.log("token"+ token);
        return {token};
    }
};