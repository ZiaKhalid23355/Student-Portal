// JWT settings in one place, so the login controller (which signs tokens)
// and the auth middleware (which verifies them) always use the same values.
// The secret comes from the environment and is never hardcoded or committed.

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not set. Add it to server/.env (see .env.example).");
  }

  return secret;
};

module.exports = { getJwtSecret, JWT_EXPIRES_IN };
