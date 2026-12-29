const suksesPayload = (res, statusCode, message, data) => {
  return res.status(statusCode).json({ success: true, message, data });
};

const errorpayload = (res, statusCode, message, data) => {
  return res.status(statusCode).json({ success: false, message, data });
};


export { suksesPayload, errorpayload };
