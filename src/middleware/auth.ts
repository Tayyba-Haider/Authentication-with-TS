import { Request,Response,NextFunction } from "express";
import { verifyToken } from "../utils/token";

export const authenticate= (req:Request, res:Response, next:NextFunction) =>{
    const token = req.headers.authorization?.split(' ')[1]; //Bearer token
    if(!token) return res.status(401).json({msg:'No token provided'});
    try{
        const verify=verifyToken(token);
        (req as any).user = verify;
        next();
    }
    catch{res.status(401).json({msg:'No token provided'});}
}
