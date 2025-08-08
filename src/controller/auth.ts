import { Request,Response } from "express";
import { AuthService } from "../services/auth";
import { Error } from "sequelize";
const service=new AuthService();

export const register= async (req:Request,res:Response) =>{
    const {username,email,password,role}=req.body;
    const user=await service.register(username,email,password,role || 'user');
    res.json(user);
}

export const login= async (req:Request,res:Response) =>{
    try{
        const {email,password} = req.body;
        const result = await service.login(email,password);
        res.json(result);
    }
    catch (e){
        res.status(401).json({msg: (e as Error).message});
    }
}