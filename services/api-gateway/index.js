import dotenv from 'dotenv';

dotenv.config({ path: './.env' });

import express from 'express';
const app = express();

app.use(express.json());

const AUTH_SERVICE = process.env.AUTH_SERVICE_URL;
const VIDEO_MANAGEMENT_SERVICE = process.env.VIDEO_MANAGEMENT_SERVICE_URL;
const VIDEO_PROCESSING_SERVICE = process.env.VIDEO_PROCESSING_SERVICE_URL;
const RECOMMENDATION_SERVICE = process.env.RECOMMENDATION_SERVICE_URL;

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`API_GATEWAY service is running on http://localhost:${PORT}`);
});
