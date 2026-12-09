import express from 'express';
import { login, signUp } from '../controllers/authController.js';

const router = express.Router();

// signup
router.post('/signup', signUp);

// login
router.post('/login', login);
// me

// getUsers

// updateUser

// deleteuser

export default router;
