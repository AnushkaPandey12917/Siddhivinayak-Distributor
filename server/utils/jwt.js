const jwt = require('jsonwebtoken');

const generateAccessToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'siddhivinayak_jwt_secret',
    { expiresIn: process.env.JWT_EXPIRE || '1d' }
  );
};

const generateRefreshToken = (id) => {
  return jwt.sign(
    { id },
    process.env.REFRESH_TOKEN_SECRET || 'siddhivinayak_refresh_secret',
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRE || '7d' }
  );
};

const verifyAccessToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET || 'siddhivinayak_jwt_secret');
};

const verifyRefreshToken = (token) => {
  return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET || 'siddhivinayak_refresh_secret');
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
