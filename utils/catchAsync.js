const catchAsync = (fn) => {
    return (req, res, next) => {
        // fn.catch((err) => next(err));
        fn(req, res, next).catch(next);
    };
};

export default catchAsync;
