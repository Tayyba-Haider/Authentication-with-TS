import { Router } from "express";
import { AuthController } from "../controller/auth";

const authController = new AuthController();

const router = Router()
router.post('/register',authController.registerc);
router.post('/login', authController.loginc);

export default router;