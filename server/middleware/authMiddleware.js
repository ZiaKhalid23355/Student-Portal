const jwt = require("jsonwebtoken");

// Authentication middleware to verify JWT token
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. No valid token provided.",
      });
    }

    const token = authHeader.split(" ")[1]; // Remove "Bearer " prefix


// Verify the token using the same secret key used during token generation
    const decoded = jwt.verify(
      token,
      "temporarySecretKey"
    );

    req.user = decoded;

    // If the token is valid, proceed to the next middleware or route handler
    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};

module.exports = authMiddleware;