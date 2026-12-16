// Vercel entry point: runs the Express app from server/ as a serverless function.
// vercel.json sends every /api/* request here.
module.exports = require("../server/app");
