import express from "express";
const router = express.Router();
import authController from '../Controllers/auth.controller.js';
const {register, login} = authController;

router.post('/register', register);
router.post('/login', login);


export default router;
