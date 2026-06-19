const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'default_secret';

const generateToken = (payload) => {
  return jwt.sign(payload, secret, { expiresIn: '7d' });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken,
};
