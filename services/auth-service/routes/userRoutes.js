import express from 'express';
import {
    login,
    protect,
    signUp,
    updatePassword,
} from '../controllers/authController.js';

const router = express.Router();

// signup
router.post('/signup', signUp);

// login
router.post('/login', login);

// updatePassword
router.post('/updatePassword', protect, updatePassword);

// me

// getUsers

// updateUser

// deleteuser

export default router;
