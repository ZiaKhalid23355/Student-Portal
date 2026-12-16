const jwt = require("jsonwebtoken");
const { getJwtSecret } = require("../config/jwt");

// Authentication middleware to verify JWT token
const authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Access denied. No valid token provided.",
    });
  }

  const token = authHeader.split(" ")[1]; // Remove "Bearer " prefix

  // Read the secret outside the try block: a missing secret is a server
  // problem (500), not an invalid token (401).
  const secret = getJwtSecret();

  try {
    // Verify the token using the same secret key used during token generation.
    // jwt.verify also rejects tokens that have expired.
    const decoded = jwt.verify(token, secret);

    req.user = decoded; // { userId, role }

    // If the token is valid, proceed to the next middleware or route handler
    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token. Please log in again.",
    });
  }
};

module.exports = authMiddleware;
