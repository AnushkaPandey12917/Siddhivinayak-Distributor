const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    const formattedErrors = error.errors
      ? error.errors.map(err => `${err.path.join('.')}: ${err.message}`)
      : [error.message];
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: formattedErrors,
    });
  }
};

module.exports = validate;
