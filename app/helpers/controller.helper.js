export const handleSuccess = (
    res,
    status = 200,
    message = "Success!",
    result = []
) => {
    return res.status(status).json({ success: true, message, result });
};

export const handleError = (
    res,
    status = 400,
    message = "Error!",
    result = []
) => {
    return res.status(status).json({ success: false, message, result });
};

export const handleCatch = (
    res,
    err,
    status = 500,
    message = "Something went wrong!",
    result = []
) => {
    console.log("Error: ",err)
    return res
        .status(status)
        .json({ success: false, message: err.message || message, result });
};
