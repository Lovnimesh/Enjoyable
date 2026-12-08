import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

import mongoose from 'mongoose';
import app from './app.js';

const DBURL = process.env.MONGODB_URI.replace(
    '<db_password>',
    process.env.MONGODB_PASSWORD,
);

const connectDB = async () => {
    try {
        mongoose.connect(DBURL, {
            dbName: process.env.DBNAME,
        });
        console.log('DB connected successfully');
    } catch (err) {
        console.log(`DB connection failed due to ${err}`);
        process.exit(1);
    }
};

connectDB();

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Auth-Service is listening on localhost:${PORT}`);
});
