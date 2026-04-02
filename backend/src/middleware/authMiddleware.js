const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  // 1. Look for the token in the headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 2. Extract the token string
      token = req.headers.authorization.split(' ')[1];

      // 3. Verify the token using your secret
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Attach the user data (id and role) to the request object
      req.user = decoded.user;

      // 5. Move to the next step (the controller)
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// This checks if the person's role is 'admin'
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next(); // They are an admin! Let them through.
  } else {
    res.status(403).json({ message: 'Access denied: Admins only' });
  }
};

module.exports = { protect, adminOnly };