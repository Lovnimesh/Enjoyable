import jwt from 'jsonwebtoken';
import { promisify } from 'util';

import User from '../models/userModel.js';
import AppError from '../../../utils/appError.js';
import catchAsync from '../../../utils/catchAsync.js';
import sendEmail from '../utils/email.js';

// sign the token
const signToken = (id) => {
    const token = jwt.sign({ id }, process.env.JWT_SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });

    return token;
};

const createAndSendToken = (res, user, statuCode) => {
    const token = signToken(user._id);

    user.password = undefined;

    return res.status(statuCode).json({
        status: 'success',
        token,
        data: {
            user,
        },
    });
};

export const signUp = catchAsync(async (req, res, next) => {
    const { email, password, confirmPassword, name } = req.body;
    const newUser = await User.create({
        name,
        email,
        password,
        confirmPassword,
    });

    createAndSendToken(res, newUser, 201);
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

    // 3) return success response
    createAndSendToken(res, user, 200);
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
            process.env.JWT_SECRET_KEY,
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

export const updatePassword = catchAsync(async (req, res, next) => {
    // 1) get the password
    const { currPassword, newPassword, confirmPassword } = req.body;

    if (!currPassword || !newPassword || !confirmPassword)
        next(new AppError(400, 'please enter the all information'));

    // 2) verify the currPassword (after the protect middleware it will be called) and user
    const user = await User.findOne(req.user._id).select('+password'); // (since select = false)

    if (!(await user.verifyPassword(currPassword)))
        return next(new AppError(401, 'please enter the correct password'));

    // 3) updates the password and send the response
    user.password = newPassword;
    user.confirmPassword = confirmPassword;

    await user.save();

    createAndSendToken(res, user, 200);
});

export const restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.include(req.user.role))
            return next(new AppError(403, 'You are not authorised'));

        next();
    };
};

export const forgotPassword = catchAsync(async (req, res, next) => {
    // implement forgot password
    // 1) verify the email
    const user = await User.findOne({ email: req.body.email });

    if (!user)
        return next(new AppError(404, 'there is no user with this email'));

    // 2) generating the random reset token
    const resetToken = user.createResetPasswordToken();

    // save the document
    await user.save({ validateBeforeSave: false });

    // 3) send the mail
    const resetURL = `${req.protocol}://${req.get('host')}/apiv1/users/resetPassword/${resetToken}`;

    const message = `Forgot your password? Submit a PATCH request with your new password and passwordConfirm to: ${resetURL}\nIf you didn't forgot your password, please ignore this email!`;

    try {
        await sendEmail({
            email: user.email,
            subject: 'Password reset token (only valid for 10 mins)',
            message,
        });
    } catch (e) {
        console.log(e);
        user.resetPasswordToken = undefined;
        user.passwordResetExpires = undefined;

        await user.save({ validateBeforeSave: false });

        return next(
            new AppError(
                500,
                'There was an error sending the email, try again later',
            ),
        );
    }

    res.status(200).json({
        status: 'success',
        message: 'token sent to mail',
    });
});

export const resetPassword = catchAsync(async (req, res, next) => {
    // implement reset password

    // 1) Get User based on the token if password reset expires
    const hashedToken = crypto
        .createHash('sha256')
        .update(req.params.token)
        .digest('hex');

    const user = await User.findOne({
        reserPasswordToken: hashedToken,
        passwordResetExpires: { $gt: Date.now() },
    });
    // 2) if token has not expired means there will be user then update the  password and set the value of tokenn to null
    if (!user) return next(400, 'token is invalid or expired');

    user.password = req.body.password;
    user.confirmPassword = req.body.confirmPassword;

    user.resetPasswordToken = undefined;
    user.passwordResetExpires = undefined;

    createAndSendToken(res, user, 200);
});
