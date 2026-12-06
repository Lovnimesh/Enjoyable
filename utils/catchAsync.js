const catchAsync = (fn) => {
    return (_req, _res, next) => {
        // fn.catch((err) => next(err));
        fn.catch(next);
    };
};

export default catchAsync;
