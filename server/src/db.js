// This file is the same pattern you've used in earlier API projects.
// It exports a function that connects to MongoDB using Mongoose.
// The server calls this function before starting the app.
// If the connection fails, we stop the server so we don't run an API
// that can't talk to its database.

import mongoose from "mongoose";

export default async function connectDB(uri) {
  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);

    // Exit with a failure code so we don't continue running a broken server
    process.exit(1);
  }
}
