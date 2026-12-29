const resSuccess = (res, statusCode, message, data) => {
  res.status(statusCode).json({ succes: true, message, data });
};

const resError = (res, statusCode, message) => {
  res.status(statusCode).json({ succes: false, message});
};

export { resSuccess, resError };
