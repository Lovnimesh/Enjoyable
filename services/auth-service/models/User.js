import mongoose from 'mongoose';
import validator from 'validator';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'user must have username'],
        unique: true,
    },
    name: {
        type: String,
        required: [true, 'please enter your name'],
    },
    email: {
        type: String,
        required: [true, 'please upload your email'],
        unique: true,
        validate: [validator.isEmail, 'please provide a valid email'],
        lowercase: true,
    },
    photo: String,
    role: {
        type: String,
        enum: ['user', 'creator', 'admin'],
        default: 'user',
    },
    password: {
        type: String,
        minLength: true,
        required: [true, 'please insert the password'],
        select: false, // to avoid sending as response
    },
});

const User = mongoose.model('User', userSchema);
export default User;
