import express from 'express';
import { signUp } from '../controllers/authController.js';

const router = express.Router();

// signup
router.post('/signup', signUp);

// login

// me

// getUsers

// updateUser

// deleteuser

export default router;
