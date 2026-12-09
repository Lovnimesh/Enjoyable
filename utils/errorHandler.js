import AppError from './appError.js';

const sendErrorDev = (err, req, res) => {
    return res.status(err.statusCode).json({
        status: err.status,
        error: err,
        message: err.message,
        stack: err.stack,
    });
};

const sendErrorProd = (err, req, res) => {
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
        });
    }

    console.log('Error 💥', err.stack);
    return res.status(err.statusCode).json({
        status: 'error',
        message: 'something went wrong',
    });
};

const handleValidationErrorDB = (err) => {
    return new AppError(
        400,
        Object.values(err.errors)
            .map((e) => e.message)
            .join(', '),
    );
};

const handelDuplicateFieldErrorDB = (err) => {
    const msg = `Duplicate field value: ${err.keyValue.email}`;
    return new AppError(400, msg);
};

const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV === 'DEVELOPMENT') {
        sendErrorDev(err, req, res);
    } else if (process.env.NODE_ENV === 'PRODUCTION') {
        if (err.name === 'ValidationError') {
            err = handleValidationErrorDB(err);
        }

        if (err.code === 11000) {
            err = handelDuplicateFieldErrorDB(err);
        }

        sendErrorProd(err, req, res);
    }
};

export default globalErrorHandler;
