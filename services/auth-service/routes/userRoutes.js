import express from 'express';
import {
    forgotPassword,
    login,
    protect,
    resetPassword,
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

// forgotPassword and resetPassword
router.post('/forgotPassword', forgotPassword);
router.post('/resetPassword', resetPassword);

// me

// getUsers

// updateUser

// deleteuser

export default router;
