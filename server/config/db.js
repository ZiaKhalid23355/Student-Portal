//connection that stores mongo url
// The connection is created once and reused. That matters on Vercel, where
// the same function instance handles many requests: without this, every
// request would open a new connection to MongoDB.
const mongoose = require("mongoose");
const seedDemoData = require("./seedDemoData");

let connectionPromise = null;

const connectDB = () => {
  if (!connectionPromise) {
    // MONGO_URI is used locally; MONGODB_URI is the name Vercel's
    // MongoDB Atlas integration sets automatically.
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

    if (!uri) {
      return Promise.reject(
        new Error("MONGO_URI is not set. Add it to server/.env (see .env.example).")
      );
    }

    const options = {};

    // Optional: pick the database name when the URI doesn't include one
    if (process.env.MONGO_DB_NAME) {
      options.dbName = process.env.MONGO_DB_NAME;
    }

    connectionPromise = mongoose
      .connect(uri, options)
      .then(async () => {
        console.log("MongoDB Connected");

        if (process.env.SEED_DEMO_DATA === "true") {
          await seedDemoData();
        }
      })
      .catch((error) => {
        // Allow the next request to retry instead of caching the failure
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
};

module.exports = connectDB;
