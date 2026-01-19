const jwt = require("jsonwebtoken");

const jwtAuthMiddleware = (req, res, next) => {
  // first check request has authorization header or not
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "token not found " });
  // extract token from Authorization or request header
  const token = req.headers.authorization.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach decoded user info to request object
    next(); // proceed to next middleware or route handler
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

// generate JWT token
const generateToken = (userData) => {
  return jwt.sign({ userData }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

module.exports = { jwtAuthMiddleware, generateToken };
