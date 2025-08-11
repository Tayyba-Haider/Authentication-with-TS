import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/token";
import { AuthenticatedUser } from "../types/express";

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1]; // Bearer token
    if (!token) return res.status(401).json({ msg: 'No token provided' });
    
    try {
        const decodedVerifiedToken = verifyToken(token);
        
        //check if we are getting an object
        if (typeof decodedVerifiedToken === 'string') {
            return res.status(401).json({ msg: 'Invalid token format' });
        }
        req.user = decodedVerifiedToken as AuthenticatedUser;
        next();
    } catch {
        res.status(401).json({ msg: 'Invalid token' });
    }
}
