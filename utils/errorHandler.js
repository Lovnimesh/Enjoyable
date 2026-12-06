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

const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.statusCode || 'error';

    if (process.env.NODE_ENV === 'DEVELOPMENT') {
        sendErrorDev(err, req, res);
    } else sendErrorProd(err, req, res);
};

export default globalErrorHandler;
