import mongoose, { Schema } from 'mongoose';
import validator from 'validator';
import bcrypt from 'bcryptjs';

const userSchema = new Schema(
    {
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
            minLength: 8,
            required: [true, 'please insert the password'],
            select: false, // to avoid sending as response
        },
        confirmPassword: {
            type: String,
            minLength: 8,
            required: [true, 'please insert the confirm password'],
            validate: {
                validator: function (el) {
                    return this.password == el;
                },
                message: 'please enter the same password',
            },
        },
    },
    {
        methods: {},
    },
);

// this only works on create and save
userSchema.pre('save', async function (next) {
    // is modified check the query field
    if (!this.isModified('password')) return next();

    this.password = await bcrypt.hash(this.password, 12);

    // after hasing remove the confirmPassword field
    this.confirmPassword = undefined;
    next();
});

const User = mongoose.model('User', userSchema);
export default User;
