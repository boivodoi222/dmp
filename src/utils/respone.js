exports.success = (res, message, data = null, code = 200) => {
  return res.status(code).json({
    success: true,
    message,
    data
  });
};

exports.error = (res, message, code = 500, error = null) => {
  return res.status(code).json({
    success: false,
    message,
    error
  });
};
