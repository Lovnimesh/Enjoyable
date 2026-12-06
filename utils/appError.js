class AppError extends Error {
    constructor(msg, statusCode) {
        super(msg);

        this.statusCode = statusCode;

        this.status = `${statusCode}`.startsWith('4') ? 'error' : 'success';

        this.isOperational = false;
    }
}

export default AppError;
