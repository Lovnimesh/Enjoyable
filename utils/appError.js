class AppError extends Error {
    constructor(statusCode, msg) {
        super(msg);

        this.statusCode = statusCode;

        // 400 -> fail, 500 -> error
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';

        this.isOperational = true;
        // operational-> Exception userbased(400/404/401)
        // programming error -> internal server error(500)

        Error.captureStackTrace(this, this.constructor);
        // to capture the stacktrace of the error
    }
}

export default AppError;
