import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      req.user = await User.findById(decoded.id).select('-password');
      console.log(`[AUTH] User verified: ${req.user.email}`);
      return next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const employerOnly = (req, res, next) => {
  if (req.user && req.user.role === 'EMPLOYER') {
    return next();
  } else {
    return res.status(403).json({ message: 'Not authorized as an employer' });
  }
};

const regularUserOnly = (req, res, next) => {
  console.log(`[AUTH] Checking regularUserOnly for: ${req.user?.email} (Role: ${req.user?.role})`);
  if (req.user && req.user.role === 'USER') {
    return next();
  } else {
    return res.status(403).json({ message: 'Not authorized as a standard user' });
  }
};

export { protect, employerOnly, regularUserOnly };
