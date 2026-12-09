import catchAsync from '../../../utils/catchAsync.js';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// sign the token
const signToken = (user) => {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });

    return token;
};

export const signUp = catchAsync(async (req, res, next) => {
    const { email, password, confirmPassword, name } = req.body;
    const newUser = await User.create({
        name,
        email,
        password,
        confirmPassword,
    });
    const token = signToken(newUser);

    res.status(201).json({
        status: 'success',
        token,
    });
});

export const login = catchAsync(async (req, res, next) => {});
