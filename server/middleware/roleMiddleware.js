// Role-based authorization middleware.
// It runs after authMiddleware, which has already verified the JWT and put
// the logged-in user's id and role on req.user.
//
// Usage: router.get("/", authMiddleware, authorizeRoles("faculty"), handler)
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "You do not have permission to perform this action.",
      });
    }

    next();
  };
};

module.exports = authorizeRoles;
