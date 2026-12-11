import express from 'express';
import { login, protect, signUp } from '../controllers/authController.js';

const router = express.Router();

router.use(protect);
// signup
router.post('/signup', signUp);

// login
router.post('/login', login);
// me

// getUsers

// updateUser

// deleteuser

export default router;
