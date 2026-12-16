import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

import mongoose from 'mongoose';
import app from './app.js';

const port = process.env.PORT || 5002;

const DBURI = process.env.MONGODB_URI.replace(
    '<db_password>',
    process.env.MONGODB_PASSWORD,
);

const connectDB = async () => {
    try {
        await mongoose.connect(DBURI, {
            dbName: process.env.DB_NAME,
        });
        console.log(`${process.env.DB_NAME} connected successfully`);
    } catch (err) {
        console.log(`DB connection failed!! ${err} occured.`);
        process.exit(1);
    }
};

connectDB();

app.listen(port, () => {
    console.log(`Video-Management-Service running on port ${port}`);
});
