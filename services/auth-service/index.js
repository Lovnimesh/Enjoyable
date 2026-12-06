import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

import mongoose from 'mongoose';
import express from 'express';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5001;

const DATABASE_URI = process.env.MONGODB_URI.replace(
    '<db_password>',
    process.env.MONGODB_PASSWORD,
);

const connectDB = async () => {
    try {
        console.log(process);
        await mongoose.connect(DATABASE_URI, {
            dbName: 'ENJOYABLE-AUTH-DB',
        });
        console.log('Database connected');
    } catch (err) {
        console.log(`Conection failed due to ${err}`);
        process.exit(1);
    }
};

connectDB();

app.listen(PORT, () => {
    console.log(`AUTH_SERVICE is listening on https://localhost:${PORT}`);
});
