// Local entry point: loads .env, connects to MongoDB, then starts listening.
// (On Vercel, api/index.js is used instead and nothing listens on a port.)
const dotenv = require("dotenv");

dotenv.config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database Connection Failed");
    console.error(error);
    process.exit(1);
  });
