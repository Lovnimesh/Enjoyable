import jwt from 'jsonwebtoken';
import { promisify } from 'util';

import User from '../models/User.js';
import AppError from '../../../utils/appError.js';
import catchAsync from '../../../utils/catchAsync.js';

// sign the token
const signToken = (id) => {
    const token = jwt.sign({ id }, process.env.JWT_SECRET_KEY, {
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
    const token = signToken(newUser._id);

    res.status(201).json({
        status: 'success',
        token,
        data: {
            newUser,
        },
    });
});

export const login = catchAsync(async (req, res, next) => {
    //1) get the data from the req
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new AppError(400, 'Please enter your email and email'));
    }

    // 2) find and verify the password
    const user = await User.findOne({ email }).select('+password');

    // check that user exist and password is same
    if (!user || !(await user.verifyPassword(password))) {
        return next(
            new AppError(401, 'Please Enter correct password or email'),
        );
    }

    const token = signToken(user._id);

    // 3) return success response
    user.password = undefined;
    res.status(200).json({
        status: 'success',
        token,
        data: {
            user,
        },
    });
});

export const protect = catchAsync(async (req, res, next) => {
    if (
        req.headers.authentication &&
        req.headers.authentication.startsWith('Bearer')
    ) {
        // 1) Get and verify the token
        const token = req.headers.authentication.split(' ')[1];
        if (!token)
            return next(
                new AppError(400, 'You are not logged in please log in'),
            );

        // insteading of using callback function we will promisify the verify method
        const decoded = await promisify(jwt.verify)(
            token,
            process.config.env.JWT_SECRET_KEY,
        );

        // 2) checkers ->
        // check that there is a user or not(token is modified or not)
        const freshUser = await User.findById(decoded.id);
        if (!freshUser)
            return next(
                new AppError(401, 'The user belonges to token doesnt exists'),
            );

        // check if password is created before the jwt creation time or not (if user changed the password due to prev password is licked, so we have to deathorised the prev created token )
        if (!freshUser.passwordChangedAfter(decoded.iat))
            return next(
                new AppError(
                    401,
                    'password is changed for this account please login again',
                ),
            );

        // 3) grant access to protected route
        req.user = freshUser;

        next();
    }
});
