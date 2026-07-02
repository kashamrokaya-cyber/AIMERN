const jwt = require('jsonwebtoken');
const User = require('../features/users/user.model');

const authMiddleware = async (req, res, next) => {
  try {
    let token;
    
    // 1. Get token from Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
   
    }
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'You are not logged in. Please provide a token.'
      });
    }

    // 2. Verify token
    let decoded;
    try {
      // First try checking with JWT_ACCESS_TOKEN (standard access token secret)
      decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN);
    } catch (err) {
      try {
        // Fallback to JWT_SECRET (registration token secret)
        decoded = jwt.verify(token, process.env.JWT_SECRET);
      } catch (err2) {
        return res.status(401).json({
          success: false,
          message: 'Invalid or expired token.'
        });
      }
    }

    // 3. Check if user still exists
    const currentUser = await User.findByPk(decoded.id);
    if (!currentUser) {
      return res.status(401).json({
        success: false,
        message: 'The user belonging to this token no longer exists.'
      });
    }

    // 4. Grant access and store user details in req.user
    req.user = currentUser;//it goes in createDoctor
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Authentication error',
      error: error.message
    });
  }
};

const restrictTo = (...roles) => {
  return (req, res, next) => {
    // Check if the user's role is in the allowed roles
    if (!req.user || !roles.includes(req.user.roles)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to perform this action.'
      });
    }
    next();
  };
};

module.exports = {
  authMiddleware,
  restrictTo
};
