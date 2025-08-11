import { Request, Response } from "express";
import { AuthService } from "../services/auth";
import { Error } from "sequelize";

export class AuthController extends AuthService {

    async registerc(req: Request, res: Response): Promise<void> {
        try {
            const { username, email, password, role } = req.body;
            const user = await super.register(username, email, password, role || 'user');
            res.json(user);
        } catch (e) {
            res.status(400).json({ msg: (e as Error).message });
        }
    }

    async loginc(req: Request, res: Response): Promise<void> {
        try {
            const { email, password } = req.body;
            const result = await super.login(email, password);
            res.json(result);
        } catch (e) {
            res.status(401).json({ msg: (e as Error).message });
        }
    }
}

const authController = new AuthController();
export const register = authController.registerc;
export const login = authController.loginc;