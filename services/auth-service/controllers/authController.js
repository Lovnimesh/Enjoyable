import catchAsync from '../../../utils/catchAsync.js';

export const signUp = catchAsync(async (req, res, next) => {
    const { username, password } = req.body;
    console.log(username, password);

    next();
});
