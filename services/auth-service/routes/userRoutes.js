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

router.post('/signup', signUp); // signup

router.post('/login', login); // login

router.patch('/updatePassword', protect, updatePassword); // updatePassword

// forgotPassword and resetPassword
router.post('/forgotPassword', forgotPassword);
router.patch('/resetPassword/:token', resetPassword);

// me

// getUsers

// updateUser

// deleteuser

export default router;
