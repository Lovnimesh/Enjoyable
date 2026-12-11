import mongoose, { Schema } from 'mongoose';
import validator from 'validator';
import bcrypt from 'bcryptjs';

const userSchema = new Schema(
    {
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
        passwordChangedAt: String,
    },
    {
        methods: {
            async verifyPassword(password) {
                return await bcrypt.compare(password, this.password);
            },

            passwordChangedAfter(JWTtimeStamp) {
                //
                const changedTimeStamp = parseInt(
                    this.passwordChangedAt.getTime() / 1000,
                    10,
                );

                return JWTtimeStamp < changedTimeStamp;
            },
        },
    },
);

// this only works on create and save
userSchema.pre('save', async function () {
    // is modified check the query field
    if (!this.isModified('password')) return;

    this.password = await bcrypt.hash(this.password, 12);

    // after hasing remove the confirmPassword field
    this.confirmPassword = undefined;
});

// sving the paswword changed at time
userSchema.pre('save', function (next) {
    // if password is not modified or new document is created  return
    if (!this.isModified('password') || this.isNew()) return next();

    this.passwordChangedAt = Date.now() - 1000;
});

const User = mongoose.model('User', userSchema);
export default User;
