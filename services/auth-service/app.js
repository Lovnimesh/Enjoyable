import express from 'express';

import globalErrorHandler from '../../utils/errorHandler.js';
import userRouter from './routes/userRoutes.js';
const app = express();

// Global middleware
app.use(express.json({ limit: '10kb' }));

// routes
app.use('/api/v1/users', userRouter);

// handling all the error at same point
app.use(globalErrorHandler);

export default app;
