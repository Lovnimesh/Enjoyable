import mongoose, { Schema } from 'mongoose';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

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
        passwordChangedAt: Date,
        resetPasswordToken: String,
        passwordResetExpires: Date,
        active: {
            type: Boolean,
        },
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

            createResetPasswordToken() {
                const resetToken = crypto.randomBytes(32).toString('hex');

                // we have to hash it before to save into the db
                this.resetPasswordToken = crypto
                    .createHash('sha256')
                    .update(resetToken)
                    .digest('hex');

                this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

                return resetToken;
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
    if (!this.isModified('password') || this.isNew) return;

    this.passwordChangedAt = Date.now() - 1000;
});

const User = mongoose.model('User', userSchema);
export default User;
